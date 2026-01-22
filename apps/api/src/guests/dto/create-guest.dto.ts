import { IsNotEmpty, IsString, IsOptional, IsEmail, IsBoolean, IsUUID } from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';

export class CreateGuestDto {
    @IsNotEmpty()
    @IsUUID()
    organizationId: string;

    @IsNotEmpty()
    @IsString()
    firstName: string;

    @IsNotEmpty()
    @IsString()
    lastName: string;

    @IsOptional()
    @IsEmail()
    email?: string;

    @IsOptional()
    @IsString()
    phone?: string;

    @IsOptional()
    @IsString()
    identityType?: string;

    @IsOptional()
    @IsString()
    identityNumber?: string;

    @IsOptional()
    @IsBoolean()
    isVip?: boolean;

    @IsOptional()
    @IsString()
    notes?: string;
}

export class UpdateGuestDto extends PartialType(CreateGuestDto) { }
