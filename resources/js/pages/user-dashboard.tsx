import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { CalendarDays, ClipboardList } from 'lucide-react';

type Workshop = {
    workshop_code: string;
    workshop_title: string;
    workshop_date: string;
    max_seats: number;
    registrations_count: number;
    venue: { venue_room: string } | null;
};

type Registration = {
    id: number;
    payment_status: 'pending' | 'paid' | 'cancelled';
    workshop: { workshop_title: string } | null;
};

export default function UserDashboard({
    upcomingEvents,
    myRegistrations,
}: {
    upcomingEvents: Workshop[];
    myRegistrations: Registration[];
}) {
    return (
        <AppLayout>
            <Head title="Dashboard" />
            <main className="min-h-screen bg-[#f4f6f8] p-6 text-gray-900">
                <div className="mb-6">
                    <h1 className="text-xl font-bold">Dashboard</h1>
                    <p className="mt-1 text-sm text-gray-600">Browse workshops and manage your registrations.</p>
                </div>

                <section className="mb-5 rounded-xl border border-gray-200 bg-white shadow-sm">
                    <div className="flex items-center justify-between gap-4 px-5 py-4">
                        <div className="flex items-center gap-3">
                            <CalendarDays className="text-blue-600" size={20} />
                            <h2 className="font-semibold">Upcoming Workshops</h2>
                        </div>
                        <Link href="/workshops" className="text-sm font-medium text-blue-600 hover:underline">
                            Browse all
                        </Link>
                    </div>
                    <div className="divide-y border-t">
                        {upcomingEvents.length > 0 ? (
                            upcomingEvents.map((workshop) => (
                                <div
                                    key={workshop.workshop_code}
                                    className="flex flex-col justify-between gap-3 px-5 py-4 sm:flex-row sm:items-center"
                                >
                                    <div>
                                        <h3 className="font-medium">{workshop.workshop_title}</h3>
                                        <p className="mt-1 text-sm text-gray-600">
                                            {new Date(workshop.workshop_date).toLocaleString()} · {workshop.venue?.venue_room ?? 'Venue TBA'}
                                        </p>
                                        <p className="mt-1 text-xs text-gray-500">
                                            {Math.max(workshop.max_seats - workshop.registrations_count, 0)} seats remaining
                                        </p>
                                    </div>
                                    <Link
                                        href="/registrations/create"
                                        className="w-fit rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                                    >
                                        Register
                                    </Link>
                                </div>
                            ))
                        ) : (
                            <p className="px-5 py-8 text-center text-sm text-gray-500">There are no upcoming workshops right now.</p>
                        )}
                    </div>
                </section>

                <section className="rounded-xl border border-gray-200 bg-white shadow-sm">
                    <div className="flex items-center justify-between gap-4 px-5 py-4">
                        <div className="flex items-center gap-3">
                            <ClipboardList className="text-blue-600" size={20} />
                            <h2 className="font-semibold">My Recent Registrations</h2>
                        </div>
                        <Link href="/my-registrations" className="text-sm font-medium text-blue-600 hover:underline">
                            View all
                        </Link>
                    </div>
                    <div className="divide-y border-t">
                        {myRegistrations.length > 0 ? (
                            myRegistrations.map((registration) => (
                                <div
                                    key={registration.id}
                                    className="flex flex-col justify-between gap-2 px-5 py-4 sm:flex-row sm:items-center"
                                >
                                    <div>
                                        <p className="font-medium">{registration.workshop?.workshop_title ?? 'Workshop'}</p>
                                        <p className="mt-1 text-xs text-gray-500">Registration ID: REG-{registration.id}</p>
                                    </div>
                                    <span className="w-fit rounded-full bg-gray-100 px-3 py-1 text-xs capitalize text-gray-700">
                                        {registration.payment_status}
                                    </span>
                                </div>
                            ))
                        ) : (
                            <div className="px-5 py-8 text-center">
                                <p className="text-sm text-gray-500">You haven’t registered for a workshop yet.</p>
                                <Link
                                    href="/workshops"
                                    className="mt-3 inline-block text-sm font-medium text-blue-600 hover:underline"
                                >
                                    Browse workshops
                                </Link>
                            </div>
                        )}
                    </div>
                </section>
            </main>
        </AppLayout>
    );
}
