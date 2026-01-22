import { IsNotEmpty, IsString, IsOptional, IsEnum, IsUUID, IsDateString, IsNumber, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateBookingDto {
    @IsNotEmpty()
    @IsUUID()
    hotelId: string;

    @IsNotEmpty()
    @IsUUID()
    guestId: string;

    @IsNotEmpty()
    @IsUUID()
    roomId: string;

    @IsNotEmpty()
    @IsDateString()
    checkInDate: string;

    @IsNotEmpty()
    @IsDateString()
    checkOutDate: string;

    @IsNotEmpty()
    @IsNumber()
    @Min(0)
    @Type(() => Number)
    totalAmount: number;

    @IsOptional()
    @IsString()
    source?: string;
}
