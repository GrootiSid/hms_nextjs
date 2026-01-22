import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuditService {
    constructor(private prisma: PrismaService) { }

    async logAction(data: {
        userId?: string;
        organizationId?: string;
        action: string;
        entity: string;
        entityId?: string;
        details?: any;
    }) {
        // Fire and forget (don't await to avoid blocking main flow)
        this.prisma.auditLog.create({
            data: {
                userId: data.userId,
                organizationId: data.organizationId,
                action: data.action,
                entity: data.entity,
                entityId: data.entityId,
                details: data.details || {},
            },
        }).catch(err => console.error('Audit Log Failed', err));
    }

    async getLogs(organizationId?: string, limit = 50) {
        return this.prisma.auditLog.findMany({
            where: { organizationId },
            include: { user: true },
            orderBy: { createdAt: 'desc' },
            take: limit,
        });
    }
}
