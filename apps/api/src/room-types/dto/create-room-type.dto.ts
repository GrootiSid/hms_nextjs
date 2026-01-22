import { IsNotEmpty, IsString, IsNumber, IsOptional, IsBoolean, IsArray, IsUUID } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateRoomTypeDto {
    @IsNotEmpty()
    @IsUUID()
    hotelId: string;

    @IsNotEmpty()
    @IsString()
    name: string;

    @IsOptional()
    @IsString()
    description?: string;

    @IsNotEmpty()
    @IsNumber()
    @Type(() => Number)
    basePrice: number;

    @IsNotEmpty()
    @IsNumber()
    @Type(() => Number)
    capacity: number;

    @IsOptional()
    @IsArray()
    amenities?: string[]; // Simplified as string array for now
}
