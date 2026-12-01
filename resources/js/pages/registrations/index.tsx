import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';

type Registration = {
    id: number;
    registration_fee: string | number;
    payment_method: 'cash' | 'gcash' | 'bank_transfer';
    payment_status: 'pending' | 'paid' | 'cancelled';
    attendee: { attendee_name: string } | null;
    workshop: { workshop_title: string } | null;
};

type RegistrationsPaginator = {
    data: Registration[];
    links: { url: string | null; label: string; active: boolean }[];
};

export default function RegistrationsIndex({ registrations }: { registrations: RegistrationsPaginator }) {
    const items = registrations.data;

    return (
        <AppLayout>
            <Head title="Registrations" />
            <div className="min-h-screen bg-gray-100 p-6">
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">Registrations</h1>
                        <p className="text-gray-600">Track attendee registrations for workshops.</p>
                    </div>
                    <Link href="/registrations/create" className="rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700">
                        New Registration
                    </Link>
                </div>

                <div className="grid gap-4">
                    {items.length === 0 ? (
                        <div className="rounded-xl bg-white p-6 shadow">
                            <p className="text-gray-500">No registrations found.</p>
                        </div>
                    ) : (
                        items.map((registration) => (
                            <div key={registration.id} className="rounded-xl bg-white p-6 shadow">
                                <div className="flex items-center justify-between gap-4">
                                    <div>
                                        <h2 className="text-xl font-semibold text-gray-800">{registration.attendee?.attendee_name ?? 'Attendee'}</h2>
                                        <p className="text-gray-500">{registration.workshop?.workshop_title ?? 'Workshop registration'}</p>
                                        <p className="mt-2 text-sm text-gray-500">
                                            Fee: ₱{Number(registration.registration_fee).toFixed(2)} · Method:{' '}
                                            {registration.payment_method === 'bank_transfer'
                                                ? 'Bank transfer'
                                                : registration.payment_method === 'gcash'
                                                  ? 'GCash'
                                                  : 'Cash'}{' '}
                                            · Status: {registration.payment_status}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Link href={`/registrations/${registration.id}`} className="text-sm font-medium text-green-600 hover:underline">
                                            View
                                        </Link>
                                        <Link href={`/registrations/${registration.id}/edit`} className="text-sm font-medium text-blue-600 hover:underline">
                                            Edit
                                        </Link>
                                        <button
                                            type="button"
                                            className="text-sm font-medium text-red-600 hover:underline"
                                            onClick={() => {
                                                if (window.confirm('Delete this registration?')) {
                                                    router.delete(`/registrations/${registration.id}`, { preserveScroll: true });
                                                }
                                            }}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {registrations.links.length > 3 && (
                    <nav aria-label="Registration pages" className="mt-6 flex flex-wrap justify-center gap-2">
                        {registrations.links.map((link, index) =>
                            link.url ? (
                                <Link
                                    key={`${link.label}-${index}`}
                                    href={link.url}
                                    aria-current={link.active ? 'page' : undefined}
                                    className={`rounded-md px-3 py-2 text-sm ${
                                        link.active ? 'bg-green-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-200'
                                    }`}
                                >
                                    {link.label.replace('&laquo;', '‹').replace('&raquo;', '›')}
                                </Link>
                            ) : (
                                <span key={`${link.label}-${index}`} className="rounded-md bg-white px-3 py-2 text-sm text-gray-400">
                                    {link.label.replace('&laquo;', '‹').replace('&raquo;', '›')}
                                </span>
                            ),
                        )}
                    </nav>
                )}
            </div>
        </AppLayout>
    );
}
