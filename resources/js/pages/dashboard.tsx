import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { CalendarDays, CheckCircle2, UserPlus, Users } from 'lucide-react';

type DashboardProps = {
    stats: {
        totalEvents: number;
        activeEvents: number;
        totalMembers: number;
        createdToday: number;
    };
    upcomingEvents: Array<{
        workshop_code: string;
        workshop_title: string;
        workshop_date: string;
        max_seats: number;
        registrations_count: number;
        venue: { venue_room: string } | null;
    }>;
    recentActivity: Array<{
        id: number;
        created_at: string;
        payment_status: 'pending' | 'paid' | 'cancelled';
        payment_method: string;
        attendee: { attendee_name: string } | null;
        workshop: { workshop_title: string } | null;
    }>;
};

function formatDate(date: string) {
    return new Intl.DateTimeFormat('en-PH', {
        month: 'short',
        day: '2-digit',
        year: 'numeric',
    }).format(new Date(date));
}

function formatTime(date: string) {
    return new Intl.DateTimeFormat('en-PH', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
    }).format(new Date(date));
}

export default function Dashboard({
    stats,
    upcomingEvents,
    recentActivity,
}: DashboardProps) {
    const cards = [
        {
            label: 'Total Events',
            value: stats.totalEvents,
            icon: CalendarDays,
            iconClass: 'bg-blue-50 text-blue-600',
        },
        {
            label: 'Active Events',
            value: stats.activeEvents,
            icon: CheckCircle2,
            iconClass: 'bg-green-50 text-green-600',
        },
        {
            label: 'Total Members',
            value: stats.totalMembers,
            icon: Users,
            iconClass: 'bg-orange-50 text-orange-500',
        },
        {
            label: 'Created in Now',
            value: stats.createdToday,
            icon: UserPlus,
            iconClass: 'bg-purple-50 text-purple-600',
        },
    ];

    return (
        <AppLayout>
            <Head title="Admin Dashboard" />
            <div className="min-h-screen bg-[#f4f6f8] p-6">
                <h1 className="mb-5 text-xl font-bold text-gray-900">Admin Dashboard</h1>

                <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {cards.map(({ label, value, icon: Icon, iconClass }) => (
                        <div
                            key={label}
                            className="flex h-[78px] items-center rounded-xl border border-gray-200 bg-white px-5 shadow-sm"
                        >
                            <div className={`mr-4 flex h-9 w-9 items-center justify-center rounded-lg ${iconClass}`}>
                                <Icon size={18} />
                            </div>
                            <div>
                                <p className="text-lg font-bold leading-tight text-gray-900">{value}</p>
                                <p className="mt-1 text-[10px] text-gray-500">{label}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <section className="mb-5 rounded-xl border border-gray-200 bg-white shadow-sm">
                    <div className="flex items-center justify-between px-5 py-3">
                        <h2 className="text-sm font-semibold text-gray-900">Upcoming Events</h2>
                        <Link
                            href="/workshops"
                            className="rounded-md bg-blue-600 px-3 py-1.5 text-[10px] font-semibold text-white hover:bg-blue-700"
                        >
                            View All
                        </Link>
                    </div>

                    <div className="overflow-x-auto border-t border-gray-100">
                        <table className="w-full text-left text-[10px]">
                            <thead className="border-b border-gray-100 bg-white text-[9px] font-bold uppercase text-gray-700">
                                <tr>
                                    <th className="px-5 py-2.5">Event</th>
                                    <th className="px-3 py-2.5">Date</th>
                                    <th className="px-3 py-2.5">Time</th>
                                    <th className="px-3 py-2.5">Venue / Room</th>
                                    <th className="px-3 py-2.5">Capacity</th>
                                    <th className="px-3 py-2.5">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {upcomingEvents.length > 0 ? (
                                    upcomingEvents.map((event) => (
                                        <tr
                                            key={event.workshop_code}
                                            className="border-b border-gray-50 last:border-0"
                                        >
                                            <td className="px-5 py-3 font-medium text-gray-900">
                                                {event.workshop_title}
                                            </td>
                                            <td className="px-3 py-3 text-gray-700">
                                                {formatDate(event.workshop_date)}
                                            </td>
                                            <td className="px-3 py-3 text-gray-700">
                                                {formatTime(event.workshop_date)}
                                            </td>
                                            <td className="px-3 py-3 text-gray-700">
                                                {event.venue?.venue_room ?? 'TBA'}
                                            </td>
                                            <td className="px-3 py-3 text-gray-700">
                                                {event.registrations_count} / {event.max_seats}
                                            </td>
                                            <td className="px-3 py-3">
                                                <span className="rounded-full bg-cyan-50 px-2 py-1 text-[8px] font-bold uppercase text-cyan-600">
                                                    Active
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={6} className="px-5 py-8 text-center text-gray-500">
                                            No upcoming events.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>

                <section className="rounded-xl border border-gray-200 bg-white shadow-sm">
                    <div className="flex items-center justify-between px-5 py-3">
                        <h2 className="text-sm font-semibold text-gray-900">Recent Activity</h2>
                        <Link
                            href="/registrations"
                            className="rounded-md bg-gray-900 px-3 py-1.5 text-[10px] font-semibold text-white hover:bg-gray-800"
                        >
                            View Logs
                        </Link>
                    </div>

                    <div className="overflow-x-auto border-t border-gray-100">
                        <table className="w-full text-left text-[10px]">
                            <thead className="border-b border-gray-100 text-[9px] font-bold uppercase text-gray-700">
                                <tr>
                                    <th className="px-5 py-2.5">Registration ID</th>
                                    <th className="px-3 py-2.5">Time</th>
                                    <th className="px-3 py-2.5">Event</th>
                                    <th className="px-3 py-2.5">Attendee</th>
                                    <th className="px-3 py-2.5">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentActivity.length > 0 ? (
                                    recentActivity.map((activity) => (
                                        <tr key={activity.id} className="border-b border-gray-50 last:border-0">
                                            <td className="px-5 py-3 font-medium text-gray-900">
                                                REG-{activity.id}
                                            </td>
                                            <td className="px-3 py-3 text-gray-700">
                                                {formatDate(activity.created_at)}
                                            </td>
                                            <td className="px-3 py-3 text-gray-700">
                                                {activity.workshop?.workshop_title ?? 'Workshop'}
                                            </td>
                                            <td className="px-3 py-3 text-gray-700">
                                                {activity.attendee?.attendee_name ?? 'Attendee'}
                                            </td>
                                            <td className="px-3 py-3 capitalize text-gray-700">
                                                {activity.payment_status}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={5} className="px-5 py-8 text-center text-gray-500">
                                            No recent activity.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>
            </div>
        </AppLayout>
    );
}