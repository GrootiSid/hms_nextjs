import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateGuestDto, UpdateGuestDto } from './dto/create-guest.dto';

@Injectable()
export class GuestsService {
    constructor(private prisma: PrismaService) { }

    async create(dto: CreateGuestDto) {
        return this.prisma.guest.create({
            data: dto,
        });
    }

    async findAll(organizationId: string, search?: string) {
        const where: any = { organizationId };

        if (search) {
            where.OR = [
                { firstName: { contains: search, mode: 'insensitive' } },
                { lastName: { contains: search, mode: 'insensitive' } },
                { email: { contains: search, mode: 'insensitive' } },
                { phone: { contains: search, mode: 'insensitive' } },
            ];
        }

        return this.prisma.guest.findMany({
            where,
            orderBy: { createdAt: 'desc' },
        });
    }

    async findOne(id: string) {
        const guest = await this.prisma.guest.findUnique({
            where: { id },
            include: {
                bookings: {
                    include: {
                        room: true,
                    },
                    orderBy: { checkInDate: 'desc' },
                },
            },
        });
        if (!guest) throw new NotFoundException('Guest not found');
        return guest;
    }

    async update(id: string, dto: UpdateGuestDto) {
        await this.findOne(id);
        return this.prisma.guest.update({
            where: { id },
            data: dto,
        });
    }
}
