"use client";

import Link from "next/link";
import {
    UserPlus,
    Search,
    MoreHorizontal,
    Mail,
    Phone,
    Briefcase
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
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// Mock Data
const staffMembers = [
    { id: "1", name: "Sarah Connor", role: "General Manager", department: "Management", email: "sarah@hotel.com", phone: "+1 555-0199", status: "Active" },
    { id: "2", name: "John Reese", role: "Receptionist", department: "Front Desk", email: "john@hotel.com", phone: "+1 555-0200", status: "Active" },
    { id: "3", name: "Harold Finch", role: "IT Specialist", department: "IT", email: "harold@hotel.com", phone: "+1 555-0201", status: "On Leave" },
    { id: "4", name: "Sameen Shaw", role: "Security", department: "Security", email: "shaw@hotel.com", phone: "+1 555-0202", status: "Active" },
];

export default function StaffPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight font-heading">Staff Directory</h2>
                    <p className="text-muted-foreground">
                        Manage your team, roles, and access.
                    </p>
                </div>
                <div className="flex gap-2">
                    <Link href="/dashboard/staff/schedule">
                        <Button variant="outline">View Schedule</Button>
                    </Link>
                    <Button>
                        <UserPlus className="mr-2 h-4 w-4" /> Add Employee
                    </Button>
                </div>
            </div>

            <div className="flex items-center space-x-2">
                <div className="relative w-full max-w-sm">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search staff..." className="pl-8" />
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {staffMembers.map((member) => (
                    <Card key={member.id} className="overflow-hidden">
                        <CardHeader className="flex flex-row items-center gap-4 bg-muted/40 pb-4">
                            <Avatar className="h-12 w-12">
                                <AvatarImage src="" />
                                <AvatarFallback>{member.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                            </Avatar>
                            <div className="grid gap-1">
                                <CardTitle className="text-lg">{member.name}</CardTitle>
                                <div className="text-xs text-muted-foreground flex items-center gap-1">
                                    <Briefcase className="h-3 w-3" /> {member.role}
                                </div>
                            </div>
                            <div className="ml-auto">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button size="icon" variant="ghost" className="h-8 w-8">
                                            <MoreHorizontal className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                        <DropdownMenuItem>View Profile</DropdownMenuItem>
                                        <DropdownMenuItem>Edit Details</DropdownMenuItem>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem className="text-red-600">Deactivate</DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        </CardHeader>
                        <CardContent className="pt-4 grid gap-3 text-sm">
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <Mail className="h-4 w-4" /> {member.email}
                            </div>
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <Phone className="h-4 w-4" /> {member.phone}
                            </div>
                            <div className="flex justify-between items-center mt-2">
                                <Badge variant={member.status === 'Active' ? 'default' : 'secondary'}>
                                    {member.status}
                                </Badge>
                                <span className="text-xs text-muted-foreground font-medium bg-muted px-2 py-1 rounded">
                                    {member.department}
                                </span>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
