
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

const stats = [
    {
        title: 'Total Workshops',
        value: '12',
        icon: '📚',
        color: 'bg-blue-100 text-blue-700',
    },
    {
        title: 'Registrations',
        value: '86',
        icon: '👥',
        color: 'bg-green-100 text-green-700',
    },
    {
        title: 'Available Seats',
        value: '34',
        icon: '💺',
        color: 'bg-yellow-100 text-yellow-700',
    },
    {
        title: 'Pending Payments',
        value: '₱2,500',
        icon: '💰',
        color: 'bg-purple-100 text-purple-700',
    },
];

const registrations = [
    {
        name: 'Juan Dela Cruz',
        email: 'juan@gmail.com',
        workshop: 'Computer Basics',
        payment: 'Paid',
    },
    {
        name: 'Maria Santos',
        email: 'maria@gmail.com',
        workshop: 'Digital Literacy',
        payment: 'Pending',
    },
    {
        name: 'Pedro Reyes',
        email: 'pedro@gmail.com',
        workshop: 'Internet Safety',
        payment: 'Paid',
    },
];

export default function Dashboard() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Workshop Dashboard" />

            <main className="flex flex-col gap-6 p-6">
                <div>
                    <h1 className="text-3xl font-bold">
                        Workshop Dashboard
                    </h1>
                    <p className="mt-2 text-gray-500">
                        Public Library Community Workshop Registration System
                    </p>
                </div>

                {/* Statistics */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {stats.map((stat) => (
                        <div
                            key={stat.title}
                            className="rounded-xl border bg-white p-5 shadow-sm dark:bg-gray-900"
                        >
                            <div className="flex items-center justify-between">
                                <p className="text-sm text-gray-500">
                                    {stat.title}
                                </p>
                                <span className={`rounded-lg p-2 ${stat.color}`}>
                                    {stat.icon}
                                </span>
                            </div>

                            <h2 className="mt-4 text-3xl font-bold">
                                {stat.value}
                            </h2>
                        </div>
                    ))}
                </div>

                {/* Quick Actions */}
                <div className="rounded-xl border bg-white p-5 dark:bg-gray-900">
                    <h2 className="mb-4 text-xl font-semibold">
                        Quick Actions
                    </h2>

                    <div className="flex flex-wrap gap-3">
                        <a
                            href="/workshops"
                            className="rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
                        >
                            + Manage Workshops
                        </a>

                        <a
                            href="/registrations"
                            className="rounded-lg bg-green-600 px-5 py-3 text-white hover:bg-green-700"
                        >
                            View Registrations
                        </a>
                    </div>
                </div>

                {/* Recent Registrations */}
                <div className="overflow-hidden rounded-xl border bg-white dark:bg-gray-900">
                    <div className="border-b p-5">
                        <h2 className="text-xl font-semibold">
                            Recent Registrations
                        </h2>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-gray-100 dark:bg-gray-800">
                                <tr>
                                    <th className="p-4">Attendee</th>
                                    <th className="p-4">Email</th>
                                    <th className="p-4">Workshop</th>
                                    <th className="p-4">Payment</th>
                                </tr>
                            </thead>

                            <tbody>
                                {registrations.map((registration) => (
                                    <tr
                                        key={registration.email}
                                        className="border-t"
                                    >
                                        <td className="p-4 font-medium">
                                            {registration.name}
                                        </td>
                                        <td className="p-4">
                                            {registration.email}
                                        </td>
                                        <td className="p-4">
                                            {registration.workshop}
                                        </td>
                                        <td className="p-4">
                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-semibold ${registration.payment === 'Paid'
                                                    ? 'bg-green-100 text-green-700'
                                                    : 'bg-yellow-100 text-yellow-700'
                                                    }`}
                                            >
                                                {registration.payment}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </AppLayout>
    );
}
