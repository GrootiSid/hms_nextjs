import { Controller, Get, Query, BadRequestException } from '@nestjs/common';
import { ReportsService } from './reports.service';

@Controller('reports')
export class ReportsController {
    constructor(private readonly reportsService: ReportsService) { }

    @Get('revenue')
    getRevenue(
        @Query('hotelId') hotelId: string,
        @Query('days') days: string = '30'
    ) {
        if (!hotelId) throw new BadRequestException('Hotel ID is required');
        return this.reportsService.getRevenueStats(hotelId, parseInt(days));
    }

    @Get('occupancy')
    getOccupancy(
        @Query('hotelId') hotelId: string,
        @Query('days') days: string = '30'
    ) {
        if (!hotelId) throw new BadRequestException('Hotel ID is required');
        return this.reportsService.getOccupancyStats(hotelId, parseInt(days));
    }
}
