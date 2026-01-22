"use client";

import { useState } from "react";
import { format, addDays, startOfToday } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Mock Data for timeline
const rooms = [
    { id: "101", name: "101 (Deluxe)" },
    { id: "102", name: "102 (Standard)" },
    { id: "103", name: "103 (Suite)" },
    { id: "201", name: "201 (Standard)" },
];

const bookings = [
    { id: "b1", roomId: "101", guest: "John Doe", start: addDays(new Date(), 0), end: addDays(new Date(), 2), color: "bg-blue-500" },
    { id: "b2", roomId: "102", guest: "Jane Smith", start: addDays(new Date(), -1), end: addDays(new Date(), 1), color: "bg-green-500" },
    { id: "b3", roomId: "103", guest: "Bob Wilson", start: addDays(new Date(), 2), end: addDays(new Date(), 5), color: "bg-purple-500" },
];

export function BookingTimeline() {
    const [currentDate, setCurrentDate] = useState(startOfToday());
    const daysToShow = 7;

    const nextDays = () => setCurrentDate(addDays(currentDate, 1));
    const prevDays = () => setCurrentDate(addDays(currentDate, -1));

    const dates = Array.from({ length: daysToShow }).map((_, i) => addDays(currentDate, i));

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                <CardTitle>Room Timeline</CardTitle>
                <div className="flex items-center space-x-2">
                    <Button variant="outline" size="icon" onClick={prevDays}>
                        <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <span className="text-sm font-medium w-32 text-center">
                        {format(currentDate, "MMM d")} - {format(addDays(currentDate, daysToShow - 1), "MMM d")}
                    </span>
                    <Button variant="outline" size="icon" onClick={nextDays}>
                        <ChevronRight className="h-4 w-4" />
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <div className="border rounded-md overflow-x-auto">
                    {/* Header Row */}
                    <div className="flex border-b min-w-[800px]">
                        <div className="w-32 p-4 font-semibold border-r bg-muted/50 sticky left-0 z-10">Room</div>
                        {dates.map((date) => (
                            <div key={date.toString()} className="flex-1 min-w-[100px] p-2 text-center border-r last:border-r-0 text-sm">
                                <div className="font-medium">{format(date, "EEE")}</div>
                                <div className="text-muted-foreground">{format(date, "d")}</div>
                            </div>
                        ))}
                    </div>

                    {/* Rows */}
                    {rooms.map((room) => (
                        <div key={room.id} className="flex border-b last:border-b-0 min-w-[800px] hover:bg-muted/10 transition-colors">
                            <div className="w-32 p-4 font-medium border-r bg-background sticky left-0 z-10">{room.name}</div>
                            {dates.map((date) => {
                                // Find booking for this room and date
                                const booking = bookings.find(b =>
                                    b.roomId === room.id &&
                                    date >= b.start &&
                                    date < b.end
                                );

                                // Determine if this is the start of the booking to show label
                                const isStart = booking && format(date, "yyyy-MM-dd") === format(booking.start, "yyyy-MM-dd");

                                return (
                                    <div key={date.toString()} className="flex-1 min-w-[100px] border-r last:border-r-0 relative p-1">
                                        {booking && (
                                            <div
                                                className={`h-full rounded-md opacity-80 ${booking.color} text-white text-xs p-1 flex items-center justify-center cursor-pointer hover:opacity-100 transition-opacity whitespace-nowrap overflow-hidden text-ellipsis`}
                                                title={`${booking.guest} (${format(booking.start, "MMM d")} - ${format(booking.end, "MMM d")})`}
                                            >
                                                {isStart ? booking.guest : ""}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
