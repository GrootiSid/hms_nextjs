import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRoomTypeDto } from './dto/create-room-type.dto';
import { UpdateRoomTypeDto } from './dto/update-room-type.dto';

@Injectable()
export class RoomTypesService {
    constructor(private prisma: PrismaService) { }

    async create(dto: CreateRoomTypeDto) {
        return this.prisma.roomType.create({
            data: {
                hotelId: dto.hotelId,
                name: dto.name,
                description: dto.description,
                basePrice: dto.basePrice,
                capacity: dto.capacity,
                amenities: dto.amenities ? JSON.stringify(dto.amenities) : undefined, // Handle JSON
            },
        });
    }

    async findAll(hotelId: string) {
        return this.prisma.roomType.findMany({
            where: { hotelId, isActive: true },
        });
    }

    async findOne(id: string) {
        const roomType = await this.prisma.roomType.findUnique({
            where: { id },
        });
        if (!roomType) throw new NotFoundException('Room Type not found');
        return roomType;
    }

    async update(id: string, dto: UpdateRoomTypeDto) {
        // Check existence
        await this.findOne(id);

        return this.prisma.roomType.update({
            where: { id },
            data: {
                ...dto,
                amenities: dto.amenities ? JSON.stringify(dto.amenities) : undefined,
            },
        });
    }

    async remove(id: string) {
        // Soft delete
        return this.prisma.roomType.update({
            where: { id },
            data: { isActive: false },
        });
    }
}
