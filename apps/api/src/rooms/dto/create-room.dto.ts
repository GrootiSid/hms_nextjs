import { IsNotEmpty, IsString, IsOptional, IsEnum, IsUUID } from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';

export enum RoomStatus {
    AVAILABLE = 'AVAILABLE',
    OCCUPIED = 'OCCUPIED',
    DIRTY = 'DIRTY',
    MAINTENANCE = 'MAINTENANCE',
    BLOCKED = 'BLOCKED',
}

export class CreateRoomDto {
    @IsNotEmpty()
    @IsUUID()
    hotelId: string;

    @IsNotEmpty()
    @IsUUID()
    roomTypeId: string;

    @IsNotEmpty()
    @IsString()
    number: string;

    @IsOptional()
    @IsString()
    floor?: string;

    @IsOptional()
    @IsEnum(RoomStatus)
    status?: RoomStatus;
}

export class UpdateRoomDto extends PartialType(CreateRoomDto) { }
