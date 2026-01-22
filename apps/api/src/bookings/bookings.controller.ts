import { Controller, Get, Post, Body, Param, Query, BadRequestException } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Controller('bookings')
export class BookingsController {
    constructor(private readonly bookingsService: BookingsService) { }

    @Post()
    create(@Body() createBookingDto: CreateBookingDto) {
        return this.bookingsService.create(createBookingDto);
    }

    @Get()
    findAll(@Query('hotelId') hotelId: string) {
        if (!hotelId) throw new BadRequestException('Hotel ID is required');
        return this.bookingsService.findAll(hotelId);
    }

    @Get('check-availability')
    async checkAvailability(
        @Query('roomId') roomId: string,
        @Query('start') startStr: string,
        @Query('end') endStr: string,
    ) {
        if (!roomId || !startStr || !endStr) {
            throw new BadRequestException('Missing parameters');
        }
        const start = new Date(startStr);
        const end = new Date(endStr);
        const isAvailable = await this.bookingsService.checkAvailability(roomId, start, end);
        return { available: isAvailable };
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.bookingsService.findOne(id);
    }
}
