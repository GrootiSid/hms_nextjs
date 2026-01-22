"use client";

import { useState } from "react";
import { Download, Calendar as CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    AreaChart,
    Area,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend
} from 'recharts';

// Mock Data (simulating backend response)
const revenueData = [
    { date: "Oct 01", revenue: 1200 },
    { date: "Oct 02", revenue: 1500 },
    { date: "Oct 03", revenue: 800 },
    { date: "Oct 04", revenue: 1900 },
    { date: "Oct 05", revenue: 2400 },
    { date: "Oct 06", revenue: 2100 },
    { date: "Oct 07", revenue: 2800 },
];

const occupancyData = [
    { date: "Oct 01", occupied: 12, total: 20, percentage: 60 },
    { date: "Oct 02", occupied: 15, total: 20, percentage: 75 },
    { date: "Oct 03", occupied: 10, total: 20, percentage: 50 },
    { date: "Oct 04", occupied: 18, total: 20, percentage: 90 },
    { date: "Oct 05", occupied: 19, total: 20, percentage: 95 },
    { date: "Oct 06", occupied: 16, total: 20, percentage: 80 },
    { date: "Oct 07", occupied: 20, total: 20, percentage: 100 },
];

export default function ReportsPage() {
    const downloadCSV = () => {
        // Simple CSV generator stub
        alert("Downloading CSV report...");
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight font-heading">Reports & Analytics</h2>
                    <p className="text-muted-foreground">
                        Performance metrics and property insights.
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline"><CalendarIcon className="mr-2 h-4 w-4" /> Last 30 Days</Button>
                    <Button onClick={downloadCSV}><Download className="mr-2 h-4 w-4" /> Export Data</Button>
                </div>
            </div>

            <Tabs defaultValue="revenue" className="space-y-4">
                <TabsList>
                    <TabsTrigger value="revenue">Revenue</TabsTrigger>
                    <TabsTrigger value="occupancy">Occupancy</TabsTrigger>
                    <TabsTrigger value="performance">Room Performance</TabsTrigger>
                </TabsList>

                <TabsContent value="revenue" className="space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Revenue Trends</CardTitle>
                            <CardDescription>Daily revenue aggregated by booking check-in date.</CardDescription>
                        </CardHeader>
                        <CardContent className="pl-2">
                            <div className="h-[350px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={revenueData}>
                                        <defs>
                                            <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
                                                <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <XAxis dataKey="date" />
                                        <YAxis />
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                        <Tooltip />
                                        <Area type="monotone" dataKey="revenue" stroke="#8884d8" fillOpacity={1} fill="url(#colorRev)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="occupancy" className="space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Occupancy Rates</CardTitle>
                            <CardDescription>Percentage of rooms occupied per day.</CardDescription>
                        </CardHeader>
                        <CardContent className="pl-2">
                            <div className="h-[350px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={occupancyData}>
                                        <XAxis dataKey="date" />
                                        <YAxis />
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                        <Tooltip />
                                        <Legend />
                                        <Bar dataKey="percentage" name="Occupancy %" fill="#82ca9d" radius={[4, 4, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="performance">
                    <Card>
                        <CardHeader>
                            <CardTitle>Room Performance</CardTitle>
                            <CardDescription>Metrics by room category (Coming Soon)</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center justify-center h-[200px] text-muted-foreground">
                                Detailed room type analysis module pending data accumulation.
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
