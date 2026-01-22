import { IsNotEmpty, IsString, IsOptional, IsEmail, IsUUID, IsDateString } from 'class-validator';

export class CreateStaffDto {
    @IsNotEmpty()
    @IsUUID()
    organizationId: string;

    @IsNotEmpty()
    @IsUUID()
    hotelId: string;

    @IsNotEmpty()
    @IsString()
    firstName: string;

    @IsNotEmpty()
    @IsString()
    lastName: string;

    @IsNotEmpty()
    @IsEmail()
    email: string;

    @IsOptional()
    @IsString()
    roleName?: string; // e.g., "Receptionist"

    @IsOptional()
    @IsString()
    department?: string;

    @IsOptional()
    @IsString()
    position?: string;
}

export class AssignShiftDto {
    @IsNotEmpty()
    @IsUUID()
    staffId: string;

    @IsNotEmpty()
    @IsDateString()
    startTime: string;

    @IsNotEmpty()
    @IsDateString()
    endTime: string;

    @IsOptional()
    @IsString()
    type?: string;
}
