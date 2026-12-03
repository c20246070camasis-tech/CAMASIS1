import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';

type ReportSummary = {
    totalUsers: number;
    totalAttendees: number;
    totalWorkshops: number;
    totalRegistrations: number;
    paidCount: number;
    pendingCount: number;
    cancelledCount: number;
    paidTotal: number | string;
    pendingTotal: number | string;
};

const currency = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' });

export default function AdminReportsIndex({ summary }: { summary: ReportSummary }) {
    const totals = [
        { label: 'User accounts', value: summary.totalUsers },
        { label: 'Attendees', value: summary.totalAttendees },
        { label: 'Workshops', value: summary.totalWorkshops },
        { label: 'Registrations', value: summary.totalRegistrations },
    ];

    return (
        <AppLayout>
            <Head title="Reports" />
            <main className="min-h-screen bg-[#f4f6f8] p-6 text-gray-900">
                <div className="mb-6">
                    <h1 className="text-xl font-bold">Reports</h1>
                    <p className="mt-1 text-sm text-gray-600">Overview of accounts, workshops, registrations, and payments.</p>
                </div>

                <section aria-label="Overall totals" className="mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {totals.map(({ label, value }) => (
                        <div key={label} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                            <p className="text-sm text-gray-500">{label}</p>
                            <p className="mt-1 text-2xl font-semibold">{value}</p>
                        </div>
                    ))}
                </section>

                <section className="rounded-xl border border-gray-200 bg-white shadow-sm">
                    <div className="border-b border-gray-100 px-5 py-4">
                        <h2 className="font-semibold">Payment summary</h2>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-gray-50 text-xs font-semibold uppercase text-gray-600">
                                <tr>
                                    <th className="px-5 py-3">Status</th>
                                    <th className="px-5 py-3">Registrations</th>
                                    <th className="px-5 py-3">Amount</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-t">
                                    <td className="px-5 py-4">Paid</td>
                                    <td className="px-5 py-4">{summary.paidCount}</td>
                                    <td className="px-5 py-4">{currency.format(Number(summary.paidTotal))}</td>
                                </tr>
                                <tr className="border-t">
                                    <td className="px-5 py-4">Pending</td>
                                    <td className="px-5 py-4">{summary.pendingCount}</td>
                                    <td className="px-5 py-4">{currency.format(Number(summary.pendingTotal))}</td>
                                </tr>
                                <tr className="border-t">
                                    <td className="px-5 py-4">Cancelled</td>
                                    <td className="px-5 py-4">{summary.cancelledCount}</td>
                                    <td className="px-5 py-4">—</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>
            </main>
        </AppLayout>
    );
}
