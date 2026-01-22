"use client";

import { use } from "react";
import { Button } from "@/components/ui/button";
import { Printer } from "lucide-react";

// Mock Invoice Data (Dynamic structure support)
const invoiceData = {
    invoiceNumber: "INV-BK101-001",
    date: "Oct 15, 2024",
    organization: {
        name: "Grand Hotel & Spa",
        address: "123 Resort Drive, Malibu, CA 90265",
        gst: "27AABCU9603R1ZM",
        phone: "+1 (555) 000-0000",
        email: "billing@grandhotel.com"
    },
    billTo: {
        name: "Alice Johnson",
        address: "42 Wallaby Way, Sydney",
        email: "alice@example.com",
        phone: "+1 555-0101"
    },
    items: [
        { description: "Superior Suite (304) - 3 Nights", quantity: 3, rate: 250.00, amount: 750.00 },
        { description: "Room Service - Dinner", quantity: 1, rate: 45.00, amount: 45.00 },
        { description: "Spa Treatment", quantity: 1, rate: 120.00, amount: 120.00 },
    ],
    subtotal: 915.00,
    taxRate: "18%",
    taxAmount: 164.70,
    total: 1079.70,
    paid: 500.00,
    due: 579.70
};

export default function InvoicePage({ params }: { params: Promise<{ bookingId: string }> }) {
    const { bookingId } = use(params);

    // In real app use bookingId to fetch invoiceData
    const data = invoiceData;

    return (
        <div className="max-w-4xl mx-auto p-8 space-y-8 bg-white min-h-screen text-black">
            {/* Header Actions - Hidden on print */}
            <div className="flex justify-between items-center print:hidden">
                <h1 className="text-2xl font-bold text-gray-800">Invoice Review</h1>
                <Button onClick={() => window.print()}>
                    <Printer className="mr-2 h-4 w-4" /> Print / Save PDF
                </Button>
            </div>

            {/* Invoice Document */}
            <div className="border border-gray-200 p-8 shadow-sm print:border-0 print:shadow-none print:p-0">

                {/* Header */}
                <div className="flex justify-between items-start border-b border-gray-100 pb-8 mb-8">
                    <div>
                        <h2 className="text-2xl font-bold font-heading text-primary bg-clip-text">{data.organization.name}</h2>
                        <div className="text-sm text-gray-500 mt-2 space-y-1">
                            <p>{data.organization.address}</p>
                            <p>GSTIN: {data.organization.gst}</p>
                            <p>{data.organization.email}</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <h3 className="text-3xl font-light text-gray-400">INVOICE</h3>
                        <div className="mt-4 space-y-1">
                            <p className="font-semibold text-gray-700">#{data.invoiceNumber}</p>
                            <p className="text-sm text-gray-500">{data.date}</p>
                        </div>
                    </div>
                </div>

                {/* Client Info */}
                <div className="grid grid-cols-2 gap-8 mb-8">
                    <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Bill To</h4>
                        <div className="text-sm text-gray-700 font-medium">
                            <p className="text-base text-gray-900">{data.billTo.name}</p>
                            <p>{data.billTo.address}</p>
                            <p>{data.billTo.email}</p>
                            <p>{data.billTo.phone}</p>
                        </div>
                    </div>
                </div>

                {/* Items Table */}
                <table className="w-full mb-8">
                    <thead>
                        <tr className="border-b border-gray-200">
                            <th className="text-left py-3 text-sm font-semibold text-gray-600">Description</th>
                            <th className="text-right py-3 text-sm font-semibold text-gray-600">Qty</th>
                            <th className="text-right py-3 text-sm font-semibold text-gray-600">Rate</th>
                            <th className="text-right py-3 text-sm font-semibold text-gray-600">Amount</th>
                        </tr>
                    </thead>
                    <tbody className="text-gray-700 text-sm">
                        {data.items.map((item, index) => (
                            <tr key={index} className="border-b border-gray-50 last:border-0">
                                <td className="py-3">{item.description}</td>
                                <td className="py-3 text-right">{item.quantity}</td>
                                <td className="py-3 text-right">${item.rate.toFixed(2)}</td>
                                <td className="py-3 text-right font-medium">${item.amount.toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {/* Totals */}
                <div className="flex justify-end">
                    <div className="w-64 space-y-3">
                        <div className="flex justify-between text-sm text-gray-600">
                            <span>Subtotal</span>
                            <span>${data.subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm text-gray-600">
                            <span>Tax ({data.taxRate})</span>
                            <span>${data.taxAmount.toFixed(2)}</span>
                        </div>
                        <div className="border-t border-gray-200 pt-3 flex justify-between text-base font-bold text-gray-900">
                            <span>Total</span>
                            <span>${data.total.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm text-green-600 pt-1">
                            <span>Amount Paid</span>
                            <span>-${data.paid.toFixed(2)}</span>
                        </div>
                        <div className="border-t border-gray-200 pt-3 flex justify-between text-lg font-bold text-primary">
                            <span>Balance Due</span>
                            <span>${data.due.toFixed(2)}</span>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-12 text-center text-xs text-gray-400 border-t border-gray-100 pt-8">
                    <p>Thank you for your business.</p>
                    <p>Please make cheques payable to "{data.organization.name}".</p>
                </div>

            </div>
        </div>
    );
}
