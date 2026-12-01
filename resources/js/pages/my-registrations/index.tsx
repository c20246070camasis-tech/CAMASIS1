import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';

type Registration = {
    id: number;
    created_at: string;
    registration_fee: string | number;
    payment_status: 'pending' | 'paid' | 'cancelled';
    attendee: { attendee_name: string; attendee_email: string } | null;
    workshop: { workshop_title: string; workshop_date: string } | null;
};

type RegistrationPage = {
    data: Registration[];
    links: { url: string | null; label: string; active: boolean }[];
};

const currency = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' });

export default function MyRegistrations({ registrations }: { registrations: RegistrationPage }) {
    return (
        <AppLayout>
            <Head title="My Registrations" />
            <main className="min-h-screen bg-[#f4f6f8] p-6 text-gray-900">
                <div className="mb-6 flex items-center justify-between gap-4">
                    <div>
                        <h1 className="text-xl font-bold">My Registrations</h1>
                        <p className="mt-1 text-sm text-gray-600">View the workshops you have registered for.</p>
                    </div>
                    <Link
                        href="/registrations/create"
                        className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                    >
                        Register Workshop
                    </Link>
                </div>

                <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b bg-gray-50 text-xs font-semibold uppercase text-gray-600">
                            <tr>
                                <th className="px-5 py-3">Workshop</th>
                                <th className="px-5 py-3">Workshop date</th>
                                <th className="px-5 py-3">Registered on</th>
                                <th className="px-5 py-3">Fee</th>
                                <th className="px-5 py-3">Payment status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {registrations.data.length > 0 ? (
                                registrations.data.map((registration) => (
                                    <tr key={registration.id} className="border-b last:border-0">
                                        <td className="px-5 py-4 font-medium">{registration.workshop?.workshop_title ?? 'Workshop'}</td>
                                        <td className="px-5 py-4 text-gray-600">
                                            {registration.workshop
                                                ? new Date(registration.workshop.workshop_date).toLocaleString()
                                                : '—'}
                                        </td>
                                        <td className="px-5 py-4 text-gray-600">
                                            {new Date(registration.created_at).toLocaleDateString()}
                                        </td>
                                        <td className="px-5 py-4">{currency.format(Number(registration.registration_fee))}</td>
                                        <td className="px-5 py-4 capitalize">{registration.payment_status}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={5} className="px-5 py-10 text-center text-gray-500">
                                        You don’t have any workshop registrations yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>

                    {registrations.links.length > 3 && (
                        <nav aria-label="Registration pages" className="flex flex-wrap justify-center gap-2 border-t p-4">
                            {registrations.links.map((link, index) =>
                                link.url ? (
                                    <Link
                                        key={`${link.label}-${index}`}
                                        href={link.url}
                                        aria-current={link.active ? 'page' : undefined}
                                        className={`rounded-md px-3 py-2 text-sm ${
                                            link.active ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                    >
                                        {link.label.replace('&laquo;', '‹').replace('&raquo;', '›')}
                                    </Link>
                                ) : (
                                    <span key={`${link.label}-${index}`} className="rounded-md bg-gray-100 px-3 py-2 text-sm text-gray-400">
                                        {link.label.replace('&laquo;', '‹').replace('&raquo;', '›')}
                                    </span>
                                ),
                            )}
                        </nav>
                    )}
                </div>
            </main>
        </AppLayout>
    );
}
