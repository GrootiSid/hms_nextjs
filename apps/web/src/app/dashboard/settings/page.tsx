"use client";

import Link from "next/link";
import {
    Settings,
    BedDouble,
    Hotel,
    Users
} from "lucide-react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

const settingsItems = [
    {
        title: "Room Types",
        description: "Manage room categories, pricing, and amenities.",
        href: "/dashboard/settings/room-types",
        icon: BedDouble,
    },
    {
        title: "Hotel Profile",
        description: "Update hotel details, address, and policies.",
        href: "/dashboard/settings/hotel",
        icon: Hotel,
    },
    {
        title: "Staff Management",
        description: "Manage staff accounts and permissions.",
        href: "/dashboard/staff",
        icon: Users,
    },
];

export default function SettingsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-3xl font-bold tracking-tight font-heading">Settings</h2>
                <p className="text-muted-foreground">
                    Configure your hotel system and preferences.
                </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {settingsItems.map((item) => (
                    <Link key={item.href} href={item.href}>
                        <Card className="hover:bg-accent/50 transition-colors cursor-pointer h-full">
                            <CardHeader className="flex flex-row items-center space-y-0 pb-2 gap-2">
                                <item.icon className="h-5 w-5 text-primary" />
                                <CardTitle className="text-base">{item.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <CardDescription>{item.description}</CardDescription>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    );
}
