
import AppLayout from '@/layouts/app-layout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { type SharedData } from '@/types';

interface Workshop {
    workshop_code: string;
    workshop_title: string;
    workshop_date: string;
    registration_fee: string | number;
}

interface WorkshopPagination {
    data: Workshop[];
    links: { url: string | null; label: string; active: boolean }[];
}

export default function WorkshopsIndex({ workshops }: { workshops: WorkshopPagination }) {
    const { auth } = usePage<SharedData>().props;
    const isAdmin = auth.user.role === 'admin';

    return (
        <AppLayout>
            <Head title="Workshops" />

            <div className="min-h-screen bg-gray-100 p-6 text-gray-900">
                <div className="mb-6 flex items-start justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">
                            Workshop List
                        </h1>
                        <p className="text-gray-600">
                            Available Public Library Workshops
                        </p>
                    </div>
                    {isAdmin && (
                        <Link
                            href="/workshops/create"
                            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                        >
                            Add Workshop
                        </Link>
                    )}
                </div>

                <div className="overflow-x-auto rounded-xl bg-white text-gray-900 shadow">
                    <table className="w-full text-left text-gray-900">
                        <thead className="bg-gray-100 text-gray-900">
                            <tr>
                                <th className="p-4">Workshop Code</th>
                                <th className="p-4">Workshop Title</th>
                                <th className="p-4">Date</th>
                                <th className="p-4">Registration Fee</th>
                                <th className="p-4">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="text-gray-800">
                            {workshops.data.length > 0 ? (
                                workshops.data.map((workshop) => (
                                    <tr
                                        key={workshop.workshop_code}
                                        className="border-t"
                                    >
                                        <td className="p-4">
                                            {workshop.workshop_code}
                                        </td>

                                        <td className="p-4">
                                            {workshop.workshop_title}
                                        </td>

                                        <td className="p-4">
                                            {new Date(workshop.workshop_date).toLocaleDateString()}
                                        </td>

                                        <td className="p-4">
                                            ₱{Number(workshop.registration_fee).toFixed(2)}
                                        </td>

                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                <Link
                                                    href={`/workshops/${workshop.workshop_code}`}
                                                    className="text-sm font-medium text-green-600 hover:underline"
                                                >
                                                    View
                                                </Link>
                                                {isAdmin && (
                                                    <>
                                                        <Link
                                                            href={`/workshops/${workshop.workshop_code}/edit`}
                                                            className="text-sm font-medium text-blue-600 hover:underline"
                                                        >
                                                            Edit
                                                        </Link>
                                                        <button
                                                            type="button"
                                                            className="text-sm font-medium text-red-600 hover:underline"
                                                            onClick={() => {
                                                                if (
                                                                    window.confirm(
                                                                        'Delete this workshop? Its registrations will also be deleted.',
                                                                    )
                                                                ) {
                                                                    router.delete(`/workshops/${workshop.workshop_code}`, {
                                                                        preserveScroll: true,
                                                                    });
                                                                }
                                                            }}
                                                        >
                                                            Delete
                                                        </button>
                                                    </>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={5} className="p-5 text-center">
                                        No workshops found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>

                    {workshops.links.length > 3 && (
                        <nav aria-label="Workshop pages" className="flex flex-wrap justify-center gap-2 border-t p-4">
                            {workshops.links.map((link, index) =>
                                link.url ? (
                                    <Link
                                        key={`${link.label}-${index}`}
                                        href={link.url}
                                        aria-current={link.active ? 'page' : undefined}
                                        className={`rounded-md px-3 py-2 text-sm ${
                                            link.active
                                                ? 'bg-blue-600 text-white'
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                    >
                                        {link.label.replace('&laquo;', '‹').replace('&raquo;', '›')}
                                    </Link>
                                ) : (
                                    <span
                                        key={`${link.label}-${index}`}
                                        className="rounded-md bg-gray-100 px-3 py-2 text-sm text-gray-400"
                                    >
                                        {link.label.replace('&laquo;', '‹').replace('&raquo;', '›')}
                                    </span>
                                ),
                            )}
                        </nav>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
