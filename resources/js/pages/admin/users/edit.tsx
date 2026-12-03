import AppLayout from '@/layouts/app-layout';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Head, Link, useForm } from '@inertiajs/react';
import { type FormEventHandler } from 'react';

type User = {
    id: number;
    name: string;
    email: string;
    role: 'admin' | 'user';
};

type UserForm = {
    name: string;
    role: 'admin' | 'user';
};

export default function AdminUserEdit({
    user,
    canChangeRole,
}: {
    user: User;
    canChangeRole: boolean;
}) {
    const { data, setData, put, processing, errors } = useForm<UserForm>({
        name: user.name,
        role: user.role,
    });

    const submit: FormEventHandler = (event) => {
        event.preventDefault();
        put(`/admin/users/${user.id}`);
    };

    return (
        <AppLayout>
            <Head title={`Edit ${user.name}`} />
            <main className="min-h-screen bg-[#f4f6f8] p-6 text-gray-900">
                <div className="mb-6 flex items-center justify-between gap-4">
                    <div>
                        <h1 className="text-xl font-bold">Edit User</h1>
                        <p className="mt-1 text-sm text-gray-600">Update account details and role.</p>
                    </div>
                    <Link href={`/admin/users/${user.id}`} className="text-sm font-medium text-blue-600 hover:underline">
                        Cancel
                    </Link>
                </div>

                <form onSubmit={submit} className="grid max-w-2xl gap-5 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                    <div className="grid gap-2">
                        <Label htmlFor="name">Name</Label>
                        <Input
                            id="name"
                            value={data.name}
                            onChange={(event) => setData('name', event.target.value)}
                            autoComplete="name"
                            required
                        />
                        <InputError message={errors.name} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="email">Email address</Label>
                        <Input id="email" type="email" value={user.email} readOnly disabled />
                        <p className="text-sm text-gray-500">Email addresses are managed by the account owner.</p>
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="role">Role</Label>
                        <select
                            id="role"
                            className="h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 disabled:cursor-not-allowed disabled:bg-gray-100"
                            value={data.role}
                            onChange={(event) => {
                                if (event.target.value === 'admin' || event.target.value === 'user') {
                                    setData('role', event.target.value);
                                }
                            }}
                            disabled={!canChangeRole}
                            required
                        >
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                        </select>
                        {!canChangeRole && <p className="text-sm text-gray-500">You cannot change your own role.</p>}
                        <InputError message={errors.role} />
                    </div>

                    <div>
                        <Button type="submit" disabled={processing} className="bg-blue-600 text-white hover:bg-blue-700">
                            {processing ? 'Saving...' : 'Save Changes'}
                        </Button>
                    </div>
                </form>
            </main>
        </AppLayout>
    );
}
