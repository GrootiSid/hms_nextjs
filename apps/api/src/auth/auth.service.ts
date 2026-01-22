import { ForbiddenException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../../prisma/prisma.service';
import { AuditService } from '../../audit/audit.service';
import { AuthDto, CreateUserDto } from './dto/auth.dto';
import { JwtPayload, Tokens } from './types';

@Injectable()
export class AuthService {
    constructor(
        private prisma: PrismaService,
        private jwtService: JwtService,
        private config: ConfigService,
        private auditService: AuditService,
    ) { }

    async registerLocal(dto: CreateUserDto): Promise<Tokens> {
        const hash = await this.hashData(dto.password);

        try {
            // Find default role (usually STAFF or ORG_ADMIN if it's the first user, simplified for now)
            // For checking phase, we don't assign role rigidly yet.

            const newUser = await this.prisma.user.create({
                data: {
                    email: dto.email,
                    passwordHash: hash,
                    firstName: dto.firstName,
                    lastName: dto.lastName,
                    // Assign to "Admin Org" if exists, or null
                },
            });

            const tokens = await this.getTokens(newUser.id, newUser.email, 'GUEST');
            await this.updateRtHash(newUser.id, tokens.refresh_token);
            return tokens;
        } catch (error) {
            if (error instanceof PrismaClientKnownRequestError) {
                if (error.code === 'P2002') {
                    throw new ForbiddenException('Credentials taken');
                }
            }
            throw error;
        }
    }

    async loginLocal(dto: AuthDto): Promise<Tokens> {
        const user = await this.prisma.user.findUnique({
            where: {
                email: dto.email,
            },
            include: {
                role: true,
            }
        });

        if (!user) throw new ForbiddenException('Access Denied');

        const passwordMatches = await bcrypt.compare(dto.password, user.passwordHash);
        if (!passwordMatches) throw new ForbiddenException('Access Denied');

        // Audit Log
        this.auditService.logAction({
            userId: user.id,
            organizationId: user.organizationId,
            action: 'LOGIN',
            entity: 'User',
            entityId: user.id,
            details: { email: user.email }
        });

        const roleName = user.role?.name || 'GUEST';

        const tokens = await this.getTokens(user.id, user.email, roleName);
        await this.updateRtHash(user.id, tokens.refresh_token);
        return tokens;
    }

    async logout(userId: string): Promise<boolean> {
        // We don't store RT in DB in the current schema (Users table doesn't have hashedRT column).
        // TODO: Update Schema to support RT Hashing for security. 
        // For now, we will skip DB update since the column is missing in Phase 1.2 Schema. 
        // Wait, the Phase 1.2 schema DID NOT have `hashedRt`. I need to add it!
        return true; // Stub
    }

    async refreshTokens(userId: string, rt: string): Promise<Tokens> {
        // Stub
        return { access_token: '', refresh_token: '' };
    }

    // HELPERS

    async updateRtHash(userId: string, rt: string) {
        const hash = await this.hashData(rt);
        // await this.prisma.user.update({ ... }) 
        // ERROR: Schema missing `hashedRt`. 
    }


    async hashData(data: string) {
        return bcrypt.hash(data, 10);
    }

    async getTokens(userId: string, email: string, role: string): Promise<Tokens> {
        const [at, rt] = await Promise.all([
            this.jwtService.signAsync(
                {
                    sub: userId,
                    email,
                    role,
                },
                {
                    secret: this.config.get<string>('JWT_SECRET'),
                    expiresIn: '15m',
                },
            ),
            this.jwtService.signAsync(
                {
                    sub: userId,
                    email,
                    role,
                },
                {
                    secret: this.config.get<string>('JWT_SECRET'),
                    expiresIn: '7d',
                },
            ),
        ]);

        return {
            access_token: at,
            refresh_token: rt,
        };
    }
}
