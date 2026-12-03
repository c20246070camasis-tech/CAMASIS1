import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { type FormEventHandler, useState } from 'react';

type User = {
    id: number;
    name: string;
    email: string;
    role: string;
    created_at: string;
};

type UserPagination = {
    data: User[];
    links: { url: string | null; label: string; active: boolean }[];
};

type UserForm = {
    name: string;
};

function ViewUserDialog({ user }: { user: User }) {
    return (
        <DialogContent className="sm:max-w-lg">
            <DialogHeader>
                <DialogTitle>{user.name}</DialogTitle>
                <DialogDescription>User account details.</DialogDescription>
            </DialogHeader>
            <dl className="grid gap-5 sm:grid-cols-2">
                <div>
                    <dt className="text-sm font-medium text-gray-500">Name</dt>
                    <dd className="mt-1 text-gray-900">{user.name}</dd>
                </div>
                <div>
                    <dt className="text-sm font-medium text-gray-500">Email</dt>
                    <dd className="mt-1 text-gray-900">{user.email}</dd>
                </div>
                <div>
                    <dt className="text-sm font-medium text-gray-500">Joined</dt>
                    <dd className="mt-1 text-gray-900">{new Date(user.created_at).toLocaleDateString()}</dd>
                </div>
            </dl>
        </DialogContent>
    );
}

function EditUserDialog({ user, onClose }: { user: User; onClose: () => void }) {
    const { data, setData, put, processing, errors } = useForm<UserForm>({
        name: user.name,
    });

    const submit: FormEventHandler = (event) => {
        event.preventDefault();
        put(`/admin/users/${user.id}`, {
            preserveScroll: true,
            onSuccess: onClose,
        });
    };

    return (
        <DialogContent className="sm:max-w-lg">
            <DialogHeader>
                <DialogTitle>Edit User</DialogTitle>
                <DialogDescription>Update {user.name}'s account name.</DialogDescription>
            </DialogHeader>
            <form onSubmit={submit} className="grid gap-4">
                <div className="grid gap-2">
                    <Label htmlFor="edit-user-name">Name</Label>
                    <Input
                        id="edit-user-name"
                        value={data.name}
                        onChange={(event) => setData('name', event.target.value)}
                        autoComplete="name"
                        required
                    />
                    <InputError message={errors.name} />
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="edit-user-email">Email address</Label>
                    <Input id="edit-user-email" type="email" value={user.email} readOnly disabled />
                    <p className="text-sm text-gray-500">Email addresses are managed by the account owner.</p>
                </div>

                <DialogFooter>
                    <button
                        type="button"
                        className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                        onClick={onClose}
                    >
                        Cancel
                    </button>
                    <Button type="submit" disabled={processing} className="bg-blue-600 text-white hover:bg-blue-700">
                        {processing ? 'Saving...' : 'Save Changes'}
                    </Button>
                </DialogFooter>
            </form>
        </DialogContent>
    );
}

export default function AdminUsersIndex({ users }: { users: UserPagination }) {
    const [viewingUser, setViewingUser] = useState<User | null>(null);
    const [editingUser, setEditingUser] = useState<User | null>(null);

    return (
        <AppLayout>
            <Head title="Manage Users" />
            <main className="min-h-screen bg-[#f4f6f8] p-6 text-gray-900">
                <div className="mb-6">
                    <h1 className="text-xl font-bold">Manage Users</h1>
                    <p className="mt-1 text-sm text-gray-600">View registered accounts and their roles.</p>
                </div>

                <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b bg-gray-50 text-xs font-semibold text-gray-600 uppercase">
                            <tr>
                                <th className="px-5 py-3">Name</th>
                                <th className="px-5 py-3">Email</th>
                                <th className="px-5 py-3">Role</th>
                                <th className="px-5 py-3">Joined</th>
                                <th className="px-5 py-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.data.length > 0 ? (
                                users.data.map((user) => (
                                    <tr key={user.id} className="border-b last:border-0">
                                        <td className="px-5 py-4 font-medium">{user.name}</td>
                                        <td className="px-5 py-4 text-gray-600">{user.email}</td>
                                        <td className="px-5 py-4 capitalize">{user.role}</td>
                                        <td className="px-5 py-4 text-gray-600">{new Date(user.created_at).toLocaleDateString()}</td>
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-3">
                                                <button
                                                    type="button"
                                                    className="text-sm font-medium text-green-600 hover:underline"
                                                    onClick={() => setViewingUser(user)}
                                                >
                                                    View
                                                </button>
                                                <button
                                                    type="button"
                                                    className="text-sm font-medium text-blue-600 hover:underline"
                                                    onClick={() => setEditingUser(user)}
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    type="button"
                                                    className="text-sm font-medium text-red-600 hover:underline"
                                                    onClick={() => {
                                                        if (window.confirm('Delete this user account? This cannot be undone.')) {
                                                            router.delete(`/admin/users/${user.id}`, { preserveScroll: true });
                                                        }
                                                    }}
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={5} className="px-5 py-10 text-center text-gray-500">
                                        No user accounts found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>

                    {users.links.length > 3 && (
                        <nav aria-label="User pages" className="flex flex-wrap justify-center gap-2 border-t p-4">
                            {users.links.map((link, index) =>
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

                <Dialog
                    open={viewingUser !== null}
                    onOpenChange={(open) => {
                        if (!open) {
                            setViewingUser(null);
                        }
                    }}
                >
                    {viewingUser && <ViewUserDialog user={viewingUser} />}
                </Dialog>

                <Dialog
                    open={editingUser !== null}
                    onOpenChange={(open) => {
                        if (!open) {
                            setEditingUser(null);
                        }
                    }}
                >
                    {editingUser && <EditUserDialog key={editingUser.id} user={editingUser} onClose={() => setEditingUser(null)} />}
                </Dialog>
            </main>
        </AppLayout>
    );
}
