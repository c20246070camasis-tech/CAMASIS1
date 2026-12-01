import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Head, Link, router } from '@inertiajs/react';

type Workshop = {
    workshop_code: string;
    workshop_title: string;
    workshop_date: string;
    registration_fee: string | number;
    max_seats: number;
    registrations_count: number;
    instructor: { instructor_name: string } | null;
    venue: { venue_room: string } | null;
    registrations?: {
        id: number;
        payment_status: string;
        attendee: { attendee_name: string } | null;
    }[];
};

export default function WorkshopsShow({ workshop, isAdmin }: { workshop: Workshop; isAdmin: boolean }) {
    const registrations = workshop.registrations ?? [];

    return (
        <AppLayout>
            <Head title={workshop.workshop_title} />
            <div className="min-h-screen bg-gray-100 p-6">
                <div className="mb-4 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">{workshop.workshop_title}</h1>
                        <p className="text-gray-600">Workshop information and registration status.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Link href="/workshops" className="text-sm font-medium text-blue-600 hover:underline">
                            Back to workshops
                        </Link>
                        {isAdmin && (
                            <>
                                <Link
                                    href={`/workshops/${workshop.workshop_code}/edit`}
                                    className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                                >
                                    Edit
                                </Link>
                                <Button
                                    type="button"
                                    variant="destructive"
                                    onClick={() => {
                                        if (window.confirm('Delete this workshop? Its registrations will also be deleted.')) {
                                            router.delete(`/workshops/${workshop.workshop_code}`);
                                        }
                                    }}
                                >
                                    Delete
                                </Button>
                            </>
                        )}
                    </div>
                </div>

                <div className="grid gap-6 rounded-xl bg-white p-6 shadow">
                    <dl className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <dt className="font-semibold text-gray-800">Workshop code</dt>
                            <dd className="text-gray-600">{workshop.workshop_code}</dd>
                        </div>
                        <div>
                            <dt className="font-semibold text-gray-800">Instructor</dt>
                            <dd className="text-gray-600">{workshop.instructor?.instructor_name ?? 'Not assigned'}</dd>
                        </div>
                        <div>
                            <dt className="font-semibold text-gray-800">Venue / room</dt>
                            <dd className="text-gray-600">{workshop.venue?.venue_room ?? 'Not assigned'}</dd>
                        </div>
                        <div>
                            <dt className="font-semibold text-gray-800">Date</dt>
                            <dd className="text-gray-600">{new Date(workshop.workshop_date).toLocaleString()}</dd>
                        </div>
                        <div>
                            <dt className="font-semibold text-gray-800">Registration fee</dt>
                            <dd className="text-gray-600">₱{Number(workshop.registration_fee).toFixed(2)}</dd>
                        </div>
                        <div>
                            <dt className="font-semibold text-gray-800">Seats</dt>
                            <dd className="text-gray-600">
                                {workshop.registrations_count} / {workshop.max_seats} registered
                            </dd>
                        </div>
                    </dl>

                    {isAdmin ? (
                        <section>
                            <h2 className="mb-3 text-lg font-semibold text-gray-800">Registrations</h2>
                            {registrations.length === 0 ? (
                                <p className="text-gray-500">No registrations for this workshop yet.</p>
                            ) : (
                                <ul className="divide-y">
                                    {registrations.map((registration) => (
                                        <li key={registration.id} className="flex justify-between py-3">
                                            <span>REG-{registration.id} · {registration.attendee?.attendee_name ?? 'Attendee'}</span>
                                            <span className="text-sm capitalize text-gray-500">{registration.payment_status}</span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </section>
                    ) : (
                        <Link
                            href="/registrations/create"
                            className="w-fit rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                        >
                            Register for this workshop
                        </Link>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
