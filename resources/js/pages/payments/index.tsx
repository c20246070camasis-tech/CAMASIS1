import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { CircleDollarSign, Clock3 } from 'lucide-react';

type Registration = {
    id: number;
    created_at: string;
    registration_fee: string | number;
    payment_method: string;
    payment_status: 'pending' | 'paid' | 'cancelled';
    attendee: { attendee_name: string } | null;
    workshop: { workshop_title: string } | null;
};

type RegistrationPage = {
    data: Registration[];
    links: { url: string | null; label: string; active: boolean }[];
};

const currency = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' });
const paymentStatusStyles: Record<Registration['payment_status'], string> = {
    paid: 'bg-green-100 text-green-800 ring-green-600/20',
    pending: 'bg-amber-100 text-amber-800 ring-amber-600/20',
    cancelled: 'bg-red-100 text-red-800 ring-red-600/20',
};

export default function Payments({
    summary,
    registrations,
}: {
    summary: { paidTotal: number; pendingTotal: number };
    registrations: RegistrationPage;
}) {
    const totals = [
        { label: 'Total paid', value: summary.paidTotal, icon: CircleDollarSign, color: 'text-green-600 bg-green-50' },
        { label: 'Pending payments', value: summary.pendingTotal, icon: Clock3, color: 'text-amber-600 bg-amber-50' },
    ];

    return (
        <AppLayout>
            <Head title="All Payments" />
            <main className="min-h-screen bg-[#f4f6f8] p-6 text-gray-900">
                <div className="mb-6">
                    <h1 className="text-2xl font-bold tracking-tight">All Payments</h1>
                    <p className="mt-1 text-sm text-gray-600">Review payment amounts and statuses across all registrations.</p>
                </div>

                <div className="mb-5 grid gap-4 sm:grid-cols-2">
                    {totals.map(({ label, value, icon: Icon, color }) => (
                        <div key={label} className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                            <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${color}`}>
                                <Icon size={22} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-600">{label}</p>
                                <p className="mt-1 text-2xl font-bold tracking-tight text-gray-900">{currency.format(Number(value))}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b bg-gray-50 text-xs font-semibold text-gray-600 uppercase">
                            <tr>
                                <th className="px-5 py-3">Attendee</th>
                                <th className="px-5 py-3">Workshop</th>
                                <th className="px-5 py-3">Date</th>
                                <th className="px-5 py-3">Payment method</th>
                                <th className="px-5 py-3">Amount</th>
                                <th className="px-5 py-3">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {registrations.data.length > 0 ? (
                                registrations.data.map((registration) => (
                                    <tr key={registration.id} className="border-b transition-colors last:border-0 hover:bg-gray-50">
                                        <td className="px-5 py-4 font-medium">{registration.attendee?.attendee_name ?? 'Attendee'}</td>
                                        <td className="px-5 py-4 font-medium">{registration.workshop?.workshop_title ?? 'Workshop'}</td>
                                        <td className="px-5 py-4 text-gray-600">{new Date(registration.created_at).toLocaleDateString()}</td>
                                        <td className="px-5 py-4 capitalize">{registration.payment_method.replace('_', ' ')}</td>
                                        <td className="px-5 py-4 font-semibold text-gray-900">
                                            {currency.format(Number(registration.registration_fee))}
                                        </td>
                                        <td className="px-5 py-4">
                                            <span
                                                className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${paymentStatusStyles[registration.payment_status]}`}
                                            >
                                                {registration.payment_status}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={6} className="px-5 py-10 text-center text-gray-500">
                                        No payment records yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>

                    {registrations.links.length > 3 && (
                        <nav aria-label="Payment pages" className="flex flex-wrap justify-center gap-2 border-t p-4">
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
