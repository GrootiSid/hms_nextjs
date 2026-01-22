import { Injectable } from '@nestjs/common';
import { EmailService } from './email.service';

@Injectable()
export class NotificationsService {
    constructor(private emailService: EmailService) { }

    async sendBookingConfirmation(booking: any) {
        // Expecting booking with guest relations
        const guestEmail = booking.guest?.email;
        if (!guestEmail) {
            console.warn('Cannot send confirmation: Guest email missing');
            return;
        }

        const subject = `Booking Confirmation - ${booking.hotel?.name || 'Grand Hotel'}`;
        const body = `
      Dear ${booking.guest.firstName},
      
      Thank you for choosing us!
      Your booking (Ref: ${booking.id.substring(0, 8).toUpperCase()}) is confirmed.
      
      Check-in: ${new Date(booking.checkInDate).toDateString()}
      Check-out: ${new Date(booking.checkOutDate).toDateString()}
      
      We look forward to hosting you.
    `;

        await this.emailService.sendEmail(guestEmail, subject, body);
    }
}
