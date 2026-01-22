"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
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
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

// Mock data until we integrate API
const initialRoomTypes = [
    { id: "1", name: "Standard Room", price: 100, capacity: 2, amenities: ["WiFi", "TV"] },
    { id: "2", name: "Deluxe Suite", price: 250, capacity: 4, amenities: ["WiFi", "TV", "Mini Bar", "Jacuzzi"] },
    { id: "3", name: "Single Bed", price: 80, capacity: 1, amenities: ["WiFi"] },
];

export default function RoomTypesPage() {
    const [roomTypes, setRoomTypes] = useState(initialRoomTypes);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight font-heading">Room Types</h2>
                    <p className="text-muted-foreground">
                        Manage your hotel room categories and pricing.
                    </p>
                </div>
                <Button>
                    <Plus className="mr-2 h-4 w-4" /> Add Room Type
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Existing Types</CardTitle>
                    <CardDescription>
                        List of all configured room types available for booking.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Base Price</TableHead>
                                <TableHead>Capacity</TableHead>
                                <TableHead>Amenities</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {roomTypes.map((type) => (
                                <TableRow key={type.id}>
                                    <TableCell className="font-medium">{type.name}</TableCell>
                                    <TableCell>${type.price.toFixed(2)}</TableCell>
                                    <TableCell>{type.capacity} Guests</TableCell>
                                    <TableCell>
                                        <div className="flex gap-1 flex-wrap">
                                            {type.amenities.map(a => <Badge key={a} variant="secondary" className="text-xs">{a}</Badge>)}
                                        </div>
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
