import { IsNotEmpty, IsString, IsNumber, IsUUID, IsEnum, Min } from 'class-validator';
import { Type } from 'class-transformer';

export enum PaymentMethod {
    CASH = 'CASH',
    CARD = 'CARD',
    UPI = 'UPI',
}

export class CreatePaymentDto {
    @IsNotEmpty()
    @IsUUID()
    bookingId: string;

    @IsNotEmpty()
    @IsNumber()
    @Min(1)
    @Type(() => Number)
    amount: number;

    @IsNotEmpty()
    @IsEnum(PaymentMethod)
    method: string; // "CASH", "CARD", "UPI"

    @IsString()
    reference?: string; // Transaction ID
}
