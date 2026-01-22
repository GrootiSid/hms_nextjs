"use client";

import { useState } from "react";
import {
    ShieldCheck,
    Search,
    Filter,
    User,
    Calendar,
    Code
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

// Mock Logs
const logs = [
    { id: "1", action: "LOGIN", user: "admin@hotel.com", entity: "User", timestamp: "Oct 12, 10:45 AM", status: "Success", details: "{ ip: 192.168.1.1 }" },
    { id: "2", action: "CREATE_BOOKING", user: "john.reese@hotel.com", entity: "Booking", timestamp: "Oct 12, 11:30 AM", status: "Success", details: "{ id: BK-101, amount: 850 }" },
    { id: "3", action: "UPDATE_ROOM", user: "sarah@hotel.com", entity: "Room", timestamp: "Oct 12, 12:15 PM", status: "Success", details: "{ status: MAINTENANCE }" },
    { id: "4", action: "DELETE_GUEST", user: "admin@hotel.com", entity: "Guest", timestamp: "Oct 11, 04:20 PM", status: "Warning", details: "{ id: G-505 }" },
];

export default function AuditLogsPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight font-heading">Audit Logs</h2>
                    <p className="text-muted-foreground">
                        Monitor system activity and security events.
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline"><Filter className="mr-2 h-4 w-4" /> Filter</Button>
                    <Button>Export Logs</Button>
                </div>
            </div>

            <div className="flex items-center space-x-2">
                <div className="relative w-full max-w-sm">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search logs..." className="pl-8" />
                </div>
            </div>

            <Card>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Timestamp</TableHead>
                                <TableHead>User</TableHead>
                                <TableHead>Action</TableHead>
                                <TableHead>Entity</TableHead>
                                <TableHead>Details</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {logs.map((log) => (
                                <TableRow key={log.id}>
                                    <TableCell className="text-muted-foreground text-sm flex items-center gap-2">
                                        <Calendar className="h-3 w-3" /> {log.timestamp}
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <User className="h-3 w-3 text-muted-foreground" />
                                            {log.user}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className="font-mono">{log.action}</Badge>
                                    </TableCell>
                                    <TableCell>{log.entity}</TableCell>
                                    <TableCell className="font-mono text-xs text-muted-foreground truncate max-w-[200px]">
                                        {log.details}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
