"use client";

import { useState } from "react";
import { addDays, format, startOfWeek } from "date-fns";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

// Mock Scheduling Data
const shifts = [
    { id: "s1", staff: "John Reese", date: addDays(startOfWeek(new Date()), 1), type: "Morning", time: "06:00 - 14:00" },
    { id: "s2", staff: "John Reese", date: addDays(startOfWeek(new Date()), 2), type: "Morning", time: "06:00 - 14:00" },
    { id: "s3", staff: "Sarah Connor", date: addDays(startOfWeek(new Date()), 1), type: "Evening", time: "14:00 - 22:00" },
    { id: "s4", staff: "Sameen Shaw", date: addDays(startOfWeek(new Date()), 3), type: "Night", time: "22:00 - 06:00" },
];

export default function SchedulePage() {
    const [currentWeek, setCurrentWeek] = useState(startOfWeek(new Date()));

    const weekDays = Array.from({ length: 7 }).map((_, i) => addDays(currentWeek, i));

    const nextWeek = () => setCurrentWeek(addDays(currentWeek, 7));
    const prevWeek = () => setCurrentWeek(addDays(currentWeek, -7));

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight font-heading">Shift Schedule</h2>
                    <p className="text-muted-foreground">
                        Manage weekly rosters and assignments.
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" onClick={prevWeek} size="icon">
                        <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <div className="flex items-center px-4 font-medium border rounded-md">
                        {format(currentWeek, "MMM d")} - {format(addDays(currentWeek, 6), "MMM d, yyyy")}
                    </div>
                    <Button variant="outline" onClick={nextWeek} size="icon">
                        <ChevronRight className="h-4 w-4" />
                    </Button>
                    <Button className="ml-2">
                        <Plus className="mr-2 h-4 w-4" /> Assign Shift
                    </Button>
                </div>
            </div>

            <Card>
                <CardContent className="p-0 overflow-x-auto">
                    <div className="min-w-[1000px]">
                        {/* Header */}
                        <div className="grid grid-cols-8 border-b text-sm font-medium">
                            <div className="p-4 border-r bg-muted/50 sticky left-0">Staff Member</div>
                            {weekDays.map((day) => (
                                <div key={day.toString()} className="p-4 text-center border-r last:border-r-0">
                                    <div>{format(day, "EEE")}</div>
                                    <div className="text-muted-foreground">{format(day, "d")}</div>
                                </div>
                            ))}
                        </div>

                        {/* Rows (Mock Staff) */}
                        {["John Reese", "Sarah Connor", "Sameen Shaw", "Harold Finch"].map((staffName) => (
                            <div key={staffName} className="grid grid-cols-8 border-b last:border-0 hover:bg-muted/5 transition-colors">
                                <div className="p-4 border-r font-medium sticky left-0 bg-background flex items-center">{staffName}</div>
                                {weekDays.map((day) => {
                                    // Find shifts for this staff on this day
                                    const dayShifts = shifts.filter(s =>
                                        s.staff === staffName &&
                                        format(s.date, "yyyy-MM-dd") === format(day, "yyyy-MM-dd")
                                    );

                                    return (
                                        <div key={day.toString()} className="p-2 border-r last:border-r-0 min-h-[80px]">
                                            {dayShifts.map(shift => (
                                                <div key={shift.id} className={`text-xs p-2 rounded mb-1 border ${shift.type === 'Morning' ? 'bg-blue-100 text-blue-700 border-blue-200' :
                                                        shift.type === 'Evening' ? 'bg-orange-100 text-orange-700 border-orange-200' :
                                                            'bg-indigo-100 text-indigo-700 border-indigo-200'
                                                    }`}>
                                                    <div className="font-semibold">{shift.type}</div>
                                                    <div className="opacity-75 text-[10px]">{shift.time}</div>
                                                </div>
                                            ))}
                                        </div>
                                    );
                                })}
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
