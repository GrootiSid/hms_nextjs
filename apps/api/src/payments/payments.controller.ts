import { Controller, Get, Post, Body, Param, Query } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { CreatePaymentDto } from './dto/create-payment.dto';

@Controller('payments')
export class PaymentsController {
    constructor(private readonly paymentsService: PaymentsService) { }

    @Post()
    create(@Body() createPaymentDto: CreatePaymentDto) {
        return this.paymentsService.create(createPaymentDto);
    }

    @Get()
    findAll(@Query('hotelId') hotelId: string) {
        return this.paymentsService.findAll(hotelId);
    }

    @Get('invoice/:bookingId')
    generateInvoice(@Param('bookingId') bookingId: string) {
        return this.paymentsService.generateInvoice(bookingId);
    }
}
