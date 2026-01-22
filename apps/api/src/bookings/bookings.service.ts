import { Injectable, BadRequestException, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingsService {
    constructor(
        private prisma: PrismaService,
        private auditService: AuditService
    ) { }

    async create(dto: CreateBookingDto) {
        // 1. Validate dates
        const start = new Date(dto.checkInDate);
        const end = new Date(dto.checkOutDate);

        if (start >= end) {
            throw new BadRequestException('Check-out date must be after check-in date');
        }

        // 2. Check Availability (Conflict Detection)
        const isAvailable = await this.checkAvailability(dto.roomId, start, end);
        if (!isAvailable) {
            throw new ConflictException('Room is not available for the selected dates');
        }

        // 3. Create Booking
        // 3. Create Booking
        const booking = await this.prisma.booking.create({
            data: {
                hotelId: dto.hotelId,
                guestId: dto.guestId,
                roomId: dto.roomId,
                checkInDate: start,
                checkOutDate: end,
                totalAmount: dto.totalAmount,
                source: dto.source || 'Direct',
                status: 'CONFIRMED', // Defaulting to confirmed for internal creation
            },
        });

        // Audit Log
        this.auditService.logAction({
            userId: 'SYSTEM', // Or injected user ID if context available
            organizationId: 'ORG-ID', // Need context
            action: 'CREATE_BOOKING',
            entity: 'Booking',
            entityId: booking.id,
            details: { total: booking.totalAmount }
        });

        return booking;
    }

    async checkAvailability(roomId: string, start: Date, end: Date): Promise<boolean> {
        const conflicts = await this.prisma.booking.count({
            where: {
                roomId: roomId,
                status: {
                    notIn: ['CANCELLED', 'CHECKED_OUT'], // Checked out bookings shouldn't block? Wait, if checked out early... 
                    // Actually, 'CHECKED_OUT' usually means past tense. FUTURE bookings that are checked out? No.
                    // Historical overlap check: overlapping bookings that are active.
                    // If status is CANCELLED, it doesn't block.
                    // If status is CHECKED_OUT, it implies the stay is OVER. 
                    // However, we are checking date ranges. 
                    // If a past booking was checked out, it occupies those dates in the past. 
                    // Re-bookings for past dates? Rare.
                    // Standard: status NOT IN ['CANCELLED']
                },
                AND: [
                    { checkInDate: { lt: end } },
                    { checkOutDate: { gt: start } },
                ],
            },
        });

        return conflicts === 0;
    }

    async findAll(hotelId: string) {
        return this.prisma.booking.findMany({
            where: { hotelId },
            include: {
                guest: true,
                room: {
                    include: { roomType: true }
                }
            },
            orderBy: { checkInDate: 'desc' },
        });
    }

    async findOne(id: string) {
        const booking = await this.prisma.booking.findUnique({
            where: { id },
            include: { guest: true, room: true },
        });
        if (!booking) throw new NotFoundException('Booking not found');
        return booking;
    }
}
