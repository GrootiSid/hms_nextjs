import { Controller, Get, Post, Body, Query, BadRequestException } from '@nestjs/common';
import { StaffService } from './staff.service';
import { CreateStaffDto, AssignShiftDto } from './dto/create-staff.dto';

@Controller('staff')
export class StaffController {
    constructor(private readonly staffService: StaffService) { }

    @Post()
    create(@Body() dto: CreateStaffDto) {
        return this.staffService.create(dto);
    }

    @Get()
    findAll(@Query('hotelId') hotelId: string) {
        if (!hotelId) throw new BadRequestException('Hotel ID is required');
        return this.staffService.findAll(hotelId);
    }

    @Post('shifts')
    assignShift(@Body() dto: AssignShiftDto) {
        return this.staffService.assignShift(dto);
    }

    @Get('shifts')
    getShifts(
        @Query('hotelId') hotelId: string,
        @Query('start') startStr: string,
        @Query('end') endStr: string,
    ) {
        if (!hotelId || !startStr || !endStr) throw new BadRequestException('Missing params');
        return this.staffService.getShifts(hotelId, new Date(startStr), new Date(endStr));
    }
}
