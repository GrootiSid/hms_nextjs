"use client";

import { use } from "react";
import {
    Calendar,
    User,
    CreditCard,
    Mail,
    CheckCircle,
    Clock
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export default function BookingDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);

    // Mock Data
    const booking = {
        id: "BK-101-001",
        status: "Confirmed",
        dates: "Oct 12 - Oct 15, 2024",
        nights: 3,
        room: "Deluxe Suite (304)",
        guests: "2 Adults",
        total: "$850.00",
        paid: "$200.00",
        due: "$650.00",
        guest: {
            name: "Alice Johnson",
            email: "alice@example.com",
            phone: "+1 555-0199"
        }
    };

    const handleResendEmail = () => {
        alert("Triggered: Resend Confirmation Email");
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <div className="flex items-center gap-2">
                        <h2 className="text-3xl font-bold tracking-tight font-heading">Booking #{booking.id}</h2>
                        <Badge className="bg-green-600 hover:bg-green-700">{booking.status}</Badge>
                    </div>
                    <p className="text-muted-foreground mt-1">
                        Created on Oct 10, 2024
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" onClick={handleResendEmail}>
                        <Mail className="mr-2 h-4 w-4" /> Resend Verification
                    </Button>
                    <Button>Check In</Button>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Reservation Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <Calendar className="h-4 w-4 text-muted-foreground" />
                                <span className="font-medium">Dates</span>
                            </div>
                            <span>{booking.dates} ({booking.nights} nights)</span>
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-muted-foreground" />
                                <span className="font-medium">Room</span>
                            </div>
                            <span>{booking.room}</span>
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <User className="h-4 w-4 text-muted-foreground" />
                                <span className="font-medium">Guests</span>
                            </div>
                            <span>{booking.guests}</span>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Guest Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                                AJ
                            </div>
                            <div>
                                <div className="font-semibold">{booking.guest.name}</div>
                                <div className="text-sm text-muted-foreground">VIP Member</div>
                            </div>
                        </div>
                        <div className="space-y-2 pt-2">
                            <div className="flex items-center gap-2 text-sm">
                                <Mail className="h-4 w-4 text-muted-foreground" />
                                {booking.guest.email}
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                                <Clock className="h-4 w-4 text-muted-foreground" />
                                {booking.guest.phone}
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
