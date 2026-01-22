import {
    LayoutDashboard,
    CalendarDays,
    BedDouble,
    Users,
    CreditCard,
    ClipboardList,
    Settings,
    Hotel,
    UserCog,
    ShieldCheck
} from 'lucide-react';

export type NavItem = {
    title: string;
    href: string;
    icon: any;
    roles?: string[]; // If undefined, accessible by all authenticated users
};

export const dashboardConfig = {
    mainNav: [
        {
            title: 'Dashboard',
            href: '/dashboard',
            icon: LayoutDashboard,
        },
        {
            title: 'Bookings',
            href: '/dashboard/bookings',
            icon: CalendarDays,
        },
        {
            title: 'Rooms',
            href: '/dashboard/rooms',
            icon: BedDouble,
        },
        {
            title: 'Guests',
            href: '/dashboard/guests',
            icon: Users,
        },
        {
            title: 'Finance',
            href: '/dashboard/finance',
            icon: CreditCard,
        },
        {
            title: 'Reports',
            href: '/dashboard/reports',
            icon: ClipboardList,
            // roles: ['ORG_ADMIN', 'HOTEL_ADMIN'],
        },
    ] as NavItem[],

    systemNav: [
        {
            title: 'Staff',
            href: '/dashboard/staff',
            icon: UserCog,
            roles: ['ORG_ADMIN', 'HOTEL_ADMIN'],
        },
        {
            title: 'Settings',
            href: '/dashboard/settings',
            icon: Settings,
        },
        {
            title: 'Audit Logs',
            href: '/dashboard/settings/logs',
            icon: ShieldCheck,
            // roles: ['SUPER_ADMIN', 'ORG_ADMIN'],
        },
    ] as NavItem[],
};
