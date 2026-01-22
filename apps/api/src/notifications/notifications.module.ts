import { Module, Global } from '@nestjs/common';
import { NotificationsService } from './notifications.service';
import { EmailService } from './email.service';

@Global() // Make it global so we don't have to import it everywhere
@Module({
    providers: [NotificationsService, EmailService],
    exports: [NotificationsService],
})
export class NotificationsModule { }
