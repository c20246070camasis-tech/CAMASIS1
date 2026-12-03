import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';

type User = {
    id: number;
    name: string;
    email: string;
    role: string;
    created_at: string;
};

export default function AdminUserShow({ user }: { user: User }) {
    return (
        <AppLayout>
            <Head title={`User: ${user.name}`} />
            <main className="min-h-screen bg-[#f4f6f8] p-6 text-gray-900">
                <div className="mb-6 flex items-center justify-between gap-4">
                    <div>
                        <h1 className="text-xl font-bold">{user.name}</h1>
                        <p className="mt-1 text-sm text-gray-600">User account details.</p>
                    </div>
                    <Link href="/admin/users" className="text-sm font-medium text-blue-600 hover:underline">
                        Back to users
                    </Link>
                </div>

                <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                    <dl className="grid gap-5 sm:grid-cols-2">
                        <div>
                            <dt className="text-sm font-medium text-gray-500">Name</dt>
                            <dd className="mt-1">{user.name}</dd>
                        </div>
                        <div>
                            <dt className="text-sm font-medium text-gray-500">Email</dt>
                            <dd className="mt-1">{user.email}</dd>
                        </div>
                        <div>
                            <dt className="text-sm font-medium text-gray-500">Joined</dt>
                            <dd className="mt-1">{new Date(user.created_at).toLocaleDateString()}</dd>
                        </div>
                    </dl>

                </section>
            </main>
        </AppLayout>
    );
}
