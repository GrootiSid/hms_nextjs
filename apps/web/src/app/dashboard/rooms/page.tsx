"use client";

import { useState } from "react";
import { Plus, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

// Mock data
const initialRooms = [
    { id: "101", number: "101", type: "Standard Room", status: "AVAILABLE", floor: "1" },
    { id: "102", number: "102", type: "Standard Room", status: "OCCUPIED", floor: "1" },
    { id: "103", number: "103", type: "Deluxe Suite", status: "DIRTY", floor: "1" },
    { id: "201", number: "201", type: "Standard Room", status: "AVAILABLE", floor: "2" },
    { id: "202", number: "202", type: "Single Bed", status: "MAINTENANCE", floor: "2" },
];

export default function RoomsPage() {
    const [rooms, setRooms] = useState(initialRooms);

    const getStatusColor = (status: string) => {
        switch (status) {
            case "AVAILABLE": return "default"; // or success variant if we had one
            case "OCCUPIED": return "secondary";
            case "DIRTY": return "destructive";
            case "MAINTENANCE": return "outline";
            default: return "secondary";
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight font-heading">Rooms Inventory</h2>
                    <p className="text-muted-foreground">
                        Manage physical rooms and their current status.
                    </p>
                </div>
                <Button>
                    <Plus className="mr-2 h-4 w-4" /> Add Room
                </Button>
            </div>

            <div className="flex items-center gap-4">
                <Select defaultValue="all">
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Filter by Status" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Statuses</SelectItem>
                        <SelectItem value="AVAILABLE">Available</SelectItem>
                        <SelectItem value="OCCUPIED">Occupied</SelectItem>
                        <SelectItem value="DIRTY">Dirty</SelectItem>
                        <SelectItem value="MAINTENANCE">Maintenance</SelectItem>
                    </SelectContent>
                </Select>
                <Select defaultValue="all">
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Filter by Type" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        <SelectItem value="standard">Standard Room</SelectItem>
                        <SelectItem value="deluxe">Deluxe Suite</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <Card>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Room Number</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>Floor</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {rooms.map((room) => (
                                <TableRow key={room.id}>
                                    <TableCell className="font-medium text-lg">{room.number}</TableCell>
                                    <TableCell>{room.type}</TableCell>
                                    <TableCell>{room.floor}</TableCell>
                                    <TableCell>
                                        <Badge variant={getStatusColor(room.status) as any}>
                                            {room.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="sm">Edit</Button>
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
