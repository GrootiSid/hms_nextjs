import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePaymentDto } from './dto/create-payment.dto';

@Injectable()
export class PaymentsService {
    constructor(private prisma: PrismaService) { }

    async create(dto: CreatePaymentDto) {
        const booking = await this.prisma.booking.findUnique({
            where: { id: dto.bookingId },
        });

        if (!booking) {
            throw new NotFoundException('Booking not found');
        }

        // Transaction: Create Payment + Update Booking Paid Amount
        return this.prisma.$transaction(async (tx) => {
            const payment = await tx.payment.create({
                data: {
                    bookingId: dto.bookingId,
                    amount: dto.amount,
                    method: dto.method,
                    reference: dto.reference || `REF-${Date.now()}`,
                    status: 'PAID', // Assuming direct success for now
                },
            });

            const newPaidAmount = Number(booking.paidAmount) + dto.amount;

            await tx.booking.update({
                where: { id: dto.bookingId },
                data: {
                    paidAmount: newPaidAmount,
                    // Auto-status update if fully paid?
                    // status: newPaidAmount >= Number(booking.totalAmount) ? 'CONFIRMED' : booking.status 
                },
            });

            return payment;
        });
    }

    async findAll(hotelId: string) {
        // List latest payments (limit 50)
        // Needs relation to Booking -> Hotel
        // But Payment doesn't have hotelId directly.
        return this.prisma.payment.findMany({
            where: {
                booking: {
                    hotelId: hotelId,
                },
            },
            include: {
                booking: {
                    include: { guest: true }
                }
            },
            orderBy: { createdAt: 'desc' },
            take: 50,
        });
    }

    async generateInvoice(bookingId: string) {
        const booking = await this.prisma.booking.findUnique({
            where: { id: bookingId },
            include: {
                guest: true,
                room: { include: { roomType: true } },
                hotel: { include: { organization: true } },
                payments: true,
            },
        });

        if (!booking) throw new NotFoundException('Booking not found');

        // Calculation Logic
        const totalAmount = Number(booking.totalAmount);
        const paidAmount = Number(booking.paidAmount);
        const dueAmount = totalAmount - paidAmount;

        // Mock GST Logic (Standard 12% for <7500, 18% for >7500 usually in India)
        const nightlyPrice = Number(booking.room?.roomType.basePrice || 0);
        const gstRate = nightlyPrice > 7500 ? 0.18 : 0.12;

        const baseAmount = totalAmount / (1 + gstRate);
        const taxAmount = totalAmount - baseAmount;

        return {
            invoiceNumber: `INV-${booking.id.substring(0, 8).toUpperCase()}`,
            date: new Date(),
            organization: {
                name: booking.hotel.organization.name,
                address: booking.hotel.organization.address,
                gst: booking.hotel.organization.gstNumber || 'N/A',
            },
            billTo: {
                name: `${booking.guest.firstName} ${booking.guest.lastName}`,
                email: booking.guest.email,
                phone: booking.guest.phone,
            },
            items: [
                {
                    description: `Room Charges (${booking.room?.roomType.name} - ${booking.room?.number})`,
                    quantity: 1, // Simplified, reality = nights
                    rate: nightlyPrice, // This is technically per night
                    amount: totalAmount, // This is simplified total
                    total: totalAmount
                }
            ],
            breakdown: {
                subtotal: baseAmount,
                taxAmount: taxAmount,
                taxRate: `${gstRate * 100}%`,
                total: totalAmount,
                paid: paidAmount,
                due: dueAmount
            },
            payments: booking.payments
        };
    }
}
