"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookingTimeline } from "@/components/bookings/booking-timeline";

export default function BookingsPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight font-heading">Bookings</h2>
                    <p className="text-muted-foreground">
                        View occupancy and manage reservations.
                    </p>
                </div>
                <Link href="/dashboard/bookings/new">
                    <Button>
                        <Plus className="mr-2 h-4 w-4" /> New Booking
                    </Button>
                </Link>
            </div>

            <BookingTimeline />
        </div>
    );
}
