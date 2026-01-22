import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { startOfDay, endOfDay, subDays, eachDayOfInterval, format } from 'date-fns';

@Injectable()
export class ReportsService {
    constructor(private prisma: PrismaService) { }

    async getRevenueStats(hotelId: string, days: number = 30) {
        const endDate = endOfDay(new Date());
        const startDate = startOfDay(subDays(new Date(), days));

        // Aggregate Bookings by CheckIn Date
        const bookings = await this.prisma.booking.findMany({
            where: {
                hotelId,
                checkInDate: {
                    gte: startDate,
                    lte: endDate,
                },
                status: { not: 'CANCELLED' },
            },
            select: {
                checkInDate: true,
                totalAmount: true,
            },
        });

        // Group by Date in JS (Simpler than raw query for now)
        const revenueMap = new Map<string, number>();

        // Initialize map with 0 for all days
        const interval = eachDayOfInterval({ start: startDate, end: endDate });
        interval.forEach(date => {
            revenueMap.set(format(date, 'yyyy-MM-dd'), 0);
        });

        bookings.forEach(booking => {
            const dateKey = format(booking.checkInDate, 'yyyy-MM-dd');
            const current = revenueMap.get(dateKey) || 0;
            revenueMap.set(dateKey, current + Number(booking.totalAmount));
        });

        return Array.from(revenueMap.entries()).map(([date, revenue]) => ({
            date,
            revenue,
        }));
    }

    async getOccupancyStats(hotelId: string, days: number = 30) {
        const endDate = endOfDay(new Date());
        const startDate = startOfDay(subDays(new Date(), days));

        // Get Total Rooms count
        const totalRooms = await this.prisma.room.count({
            where: { hotelId, status: { not: 'MAINTENANCE' } },
        });

        if (totalRooms === 0) return [];

        // Get all bookings that overlap with the date range
        const bookings = await this.prisma.booking.findMany({
            where: {
                hotelId,
                status: { notIn: ['CANCELLED', 'NO_SHOW'] },
                AND: [
                    { checkInDate: { lte: endDate } },
                    { checkOutDate: { gte: startDate } },
                ]
            },
            select: {
                checkInDate: true,
                checkOutDate: true,
            }
        });

        const interval = eachDayOfInterval({ start: startDate, end: endDate });

        const stats = interval.map(date => {
            // Count active bookings for this specific date
            const occupiedCount = bookings.filter(b =>
                date >= startOfDay(b.checkInDate) &&
                date < startOfDay(b.checkOutDate) // Check-out day is not occupied
            ).length;

            return {
                date: format(date, 'yyyy-MM-dd'),
                occupied: occupiedCount,
                total: totalRooms,
                percentage: Math.round((occupiedCount / totalRooms) * 100)
            };
        });

        return stats;
    }
}
