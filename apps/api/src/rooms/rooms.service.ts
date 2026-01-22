import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRoomDto, UpdateRoomDto } from './dto/create-room.dto';

@Injectable()
export class RoomsService {
    constructor(private prisma: PrismaService) { }

    async create(dto: CreateRoomDto) {
        // Check if room number already exists in this hotel
        const existing = await this.prisma.room.findUnique({
            where: {
                hotelId_number: {
                    hotelId: dto.hotelId,
                    number: dto.number,
                },
            },
        });

        if (existing) {
            throw new BadRequestException(`Room ${dto.number} already exists in this hotel.`);
        }

        return this.prisma.room.create({
            data: {
                hotelId: dto.hotelId,
                roomTypeId: dto.roomTypeId,
                number: dto.number,
                floor: dto.floor,
                status: dto.status || 'AVAILABLE',
            },
        });
    }

    async findAll(hotelId: string) {
        return this.prisma.room.findMany({
            where: { hotelId },
            include: {
                roomType: true,
            },
        });
    }

    async findOne(id: string) {
        const room = await this.prisma.room.findUnique({
            where: { id },
            include: { roomType: true },
        });
        if (!room) throw new NotFoundException('Room not found');
        return room;
    }

    async update(id: string, dto: UpdateRoomDto) {
        await this.findOne(id);
        return this.prisma.room.update({
            where: { id },
            data: dto,
        });
    }

    async remove(id: string) {
        // Hard delete or status update? Schema doesn't have deletedAt for Room, but it's fine.
        // Usually we don't delete rooms if they have bookings history.
        // For now, let's implement validation later.
        return this.prisma.room.delete({
            where: { id },
        });
    }
}
