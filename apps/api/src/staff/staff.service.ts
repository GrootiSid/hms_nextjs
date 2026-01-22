import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateStaffDto, AssignShiftDto } from './dto/create-staff.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class StaffService {
    constructor(private prisma: PrismaService) { }

    async create(dto: CreateStaffDto) {
        // 1. Check if user exists
        const existingUser = await this.prisma.user.findUnique({
            where: { email: dto.email },
        });
        if (existingUser) throw new ConflictException('User with this email already exists');

        // 2. Create User + Staff in transaction
        return this.prisma.$transaction(async (tx) => {
            // Default password "staff123"
            const hash = await bcrypt.hash('staff123', 10);

            const user = await tx.user.create({
                data: {
                    email: dto.email,
                    passwordHash: hash,
                    firstName: dto.firstName,
                    lastName: dto.lastName,
                    organizationId: dto.organizationId,
                    // roleId: userRole.id // Ideally lookup Role by name "STAFF" and assign
                },
            });

            const staff = await tx.staff.create({
                data: {
                    userId: user.id,
                    hotelId: dto.hotelId,
                    department: dto.department,
                    position: dto.position,
                    joinDate: new Date(),
                },
            });

            return staff;
        });
    }

    async findAll(hotelId: string) {
        return this.prisma.staff.findMany({
            where: { hotelId },
            include: {
                user: true,
            },
        });
    }

    async assignShift(dto: AssignShiftDto) {
        // Check overlap? (Simple version: just create)
        return this.prisma.shift.create({
            data: {
                staffId: dto.staffId,
                startTime: new Date(dto.startTime),
                endTime: new Date(dto.endTime),
                type: dto.type,
            },
        });
    }

    async getShifts(hotelId: string, from: Date, to: Date) {
        return this.prisma.shift.findMany({
            where: {
                staff: { hotelId },
                startTime: { gte: from },
                endTime: { lte: to },
            },
            include: {
                staff: { include: { user: true } },
            },
            orderBy: { startTime: 'asc' },
        });
    }
}
