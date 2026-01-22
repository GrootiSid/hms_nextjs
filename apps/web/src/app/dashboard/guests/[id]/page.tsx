"use client";

import { use } from "react"; // Next.js 15+ param unwrapping
import {
    User,
    Mail,
    Phone,
    MapPin,
    Calendar,
    CreditCard,
    Star
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

// Mock Data
const guestData = {
    id: "1",
    name: "Alice Johnson",
    email: "alice@example.com",
    phone: "+1 (555) 123-4567",
    address: "123 Main St, New York, NY",
    isVip: true,
    joinDate: "Jan 15, 2024",
    totalSpend: "$4,520.00",
    visits: 5,
    bookings: [
        { id: "101", room: "Superior Suite (304)", dates: "Oct 12 - Oct 15, 2024", status: "Upcoming", amount: "$850.00" },
        { id: "98", room: "Deluxe Kind (201)", dates: "Aug 05 - Aug 10, 2024", status: "Completed", amount: "$1,200.00" },
        { id: "54", room: "Standard (105)", dates: "Mar 01 - Mar 03, 2024", status: "Completed", amount: "$450.00" },
    ]
};

export default function GuestDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);

    // In a real app, fetch data using id
    const guest = guestData;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-2xl font-bold text-primary">AJ</span>
                    </div>
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight font-heading flex items-center gap-2">
                            {guest.name}
                            {guest.isVip && <Badge className="bg-yellow-500 hover:bg-yellow-600"><Star className="h-3 w-3 mr-1 fill-current" /> VIP</Badge>}
                        </h2>
                        <p className="text-muted-foreground flex items-center gap-2 text-sm mt-1">
                            <MapPin className="h-3 w-3" /> {guest.address}
                        </p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline">Edit Profile</Button>
                    <Button>New Booking</Button>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-7">
                <div className="md:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Contact Info</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-2 text-sm">
                                <Mail className="h-4 w-4 text-muted-foreground" />
                                {guest.email}
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                                <Phone className="h-4 w-4 text-muted-foreground" />
                                {guest.phone}
                            </div>
                            <Separator />
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Member Since</span>
                                <span>{guest.joinDate}</span>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Notes</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Textarea placeholder="Add private notes about this guest..." className="min-h-[100px]" defaultValue="Prefers high floor. Allergic to peanuts." />
                        </CardContent>
                    </Card>
                </div>

                <div className="md:col-span-5 space-y-6">
                    <div className="grid gap-4 md:grid-cols-3">
                        <Card>
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">Total Spend</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{guest.totalSpend}</div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">Total Visits</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{guest.visits}</div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">Last Visit</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">Aug 10</div>
                            </CardContent>
                        </Card>
                    </div>

                    <Card>
                        <CardHeader>
                            <CardTitle>Booking History</CardTitle>
                            <CardDescription>Past and upcoming reservations.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {guest.bookings.map((booking) => (
                                    <div key={booking.id} className="flex items-center justify-between border-b last:border-0 pb-4 last:pb-0">
                                        <div className="space-y-1">
                                            <p className="font-medium">{booking.room}</p>
                                            <div className="flex items-center text-sm text-muted-foreground gap-2">
                                                <Calendar className="h-3 w-3" /> {booking.dates}
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-medium">{booking.amount}</p>
                                            <Badge variant={booking.status === "Upcoming" ? "default" : "secondary"}>{booking.status}</Badge>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
