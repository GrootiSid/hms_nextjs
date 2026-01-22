import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { AuditService } from './audit.service';

@Controller('audit')
export class AuditController {
    constructor(private readonly auditService: AuditService) { }

    @Get()
    getLogs(@Query('organizationId') organizationId: string) {
        // In real app, verify user has permission to view org logs
        return this.auditService.getLogs(organizationId);
    }
}
