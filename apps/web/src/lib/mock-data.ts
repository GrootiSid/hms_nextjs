import { addDays, format, subDays } from "date-fns";

export type DailyMetric = {
    date: string;
    revenue: number;
    occupancy: number; // Percentage
};

export const generateHistoricalData = (days: number = 30): DailyMetric[] => {
    const data: DailyMetric[] = [];
    const today = new Date();

    for (let i = days; i >= 0; i--) {
        const current = subDays(today, i);
        // Simulate "weekend spikes" logic
        const dayOfWeek = current.getDay();
        const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

        // Base revenue + random fluctuation + weekend boost
        const baseRev = 2000;
        const variant = Math.floor(Math.random() * 1500);
        const boost = isWeekend ? 1500 : 0;

        data.push({
            date: format(current, "MMM dd"),
            revenue: baseRev + variant + boost,
            occupancy: isWeekend ? 85 + Math.random() * 10 : 60 + Math.random() * 15,
        });
    }

    return data;
};

export const mockTransactions = [
    {
        guest: "Alice Johnson",
        email: "alice@example.com",
        amount: "+$1,250.00",
        status: "Confirmed",
        avatar: "/avatars/01.png",
        initials: "AJ"
    },
    {
        guest: "Robert Smith",
        email: "robert.s@company.com",
        amount: "+$450.00",
        status: "Pending",
        avatar: "/avatars/02.png",
        initials: "RS"
    },
    {
        guest: "Karen Williams",
        email: "karen.w@example.com",
        amount: "+$2,100.00",
        status: "Confirmed",
        avatar: "/avatars/03.png",
        initials: "KW"
    },
    {
        guest: "James Brown",
        email: "j.brown@test.com",
        amount: "+$320.00",
        status: "Checked In",
        avatar: "/avatars/04.png",
        initials: "JB"
    },
    {
        guest: "Linda Davis",
        email: "linda.d@example.com",
        amount: "+$850.00",
        status: "Confirmed",
        avatar: "/avatars/05.png",
        initials: "LD"
    },
];
