"use client";

import { useState } from "react";
import Link from "next/link";
import {
    CreditCard,
    TrendingUp,
    DollarSign,
    Download,
    Calendar,
    FileText
} from "lucide-react";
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

// Mock Transaction Data
const transactions = [
    { id: "tx1", date: "Oct 12, 2024", guest: "Alice Johnson", amount: 150.00, method: "Credit Card", status: "Success", type: "Payment", bookingRef: "BK-101" },
    { id: "tx2", date: "Oct 12, 2024", guest: "Bob Smith", amount: 200.00, method: "UPI", status: "Success", type: "Payment", bookingRef: "BK-102" },
    { id: "tx3", date: "Oct 11, 2024", guest: "Charlie Brown", amount: 50.00, method: "Cash", status: "Success", type: "Partial", bookingRef: "BK-103" },
    { id: "tx4", date: "Oct 10, 2024", guest: "Dave Wilson", amount: -50.00, method: "Refund", status: "Success", type: "Refund", bookingRef: "BK-100" },
];

export default function FinancePage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight font-heading">Finance & Billing</h2>
                    <p className="text-muted-foreground">
                        Monitor revenue, track payments, and generate invoices.
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline"><Download className="mr-2 h-4 w-4" /> Export Report</Button>
                    <Button><Plus className="mr-2 h-4 w-4" /> Record Payment</Button>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Revenue (Oct)</CardTitle>
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$12,450.00</div>
                        <p className="text-xs text-muted-foreground">+20.1% from last month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Pending Payments</CardTitle>
                        <CreditCard className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$850.00</div>
                        <p className="text-xs text-muted-foreground">12 active bookings</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Avg. Transaction</CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$185.00</div>
                        <p className="text-xs text-muted-foreground">+4% from last month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Refunds</CardTitle>
                        <Download className="h-4 w-4 text-muted-foreground rotate-180" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-red-500">$150.00</div>
                        <p className="text-xs text-muted-foreground">3 processed this month</p>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Recent Transactions</CardTitle>
                    <CardDescription>
                        Latest payments and refunds across all bookings.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date</TableHead>
                                <TableHead>Booking Ref</TableHead>
                                <TableHead>Guest</TableHead>
                                <TableHead>Method</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead className="text-right">Amount</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {transactions.map((tx) => (
                                <TableRow key={tx.id}>
                                    <TableCell className="font-medium text-muted-foreground text-sm">{tx.date}</TableCell>
                                    <TableCell className="font-medium">{tx.bookingRef}</TableCell>
                                    <TableCell>{tx.guest}</TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            {tx.method === "Credit Card" && <CreditCard className="h-3 w-3" />}
                                            {tx.method}
                                        </div>
                                    </TableCell>
                                    <TableCell><Badge variant="outline">{tx.type}</Badge></TableCell>
                                    <TableCell className={`text-right font-medium ${tx.amount < 0 ? "text-red-500" : "text-green-600"}`}>
                                        {tx.amount < 0 ? "-" : "+"}${Math.abs(tx.amount).toFixed(2)}
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Link href={`/dashboard/finance/invoice/1`}>
                                            <Button variant="ghost" size="icon" title="View Invoice">
                                                <FileText className="h-4 w-4 text-muted-foreground" />
                                            </Button>
                                        </Link>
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

// Workaround for missing Plus icon import in mock
import { Plus } from "lucide-react";
