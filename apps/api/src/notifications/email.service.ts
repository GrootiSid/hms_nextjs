import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class EmailService {
    private readonly logger = new Logger(EmailService.name);

    async sendEmail(to: string, subject: string, body: string) {
        // In a real app, this would use nodemailer or SendGrid
        this.logger.log(`[STUB] Sending Email to: ${to}`);
        this.logger.log(`[STUB] Subject: ${subject}`);
        this.logger.log(`[STUB] Body: ${body}`);
        return true; // Simulate success
    }
}
