import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { type FormEventHandler, useState } from 'react';

type Registration = {
    id: number;
    workshop_code: string;
    created_at: string;
    registration_fee: string | number;
    payment_method: 'cash' | 'gcash' | 'bank_transfer';
    payment_status: 'pending' | 'paid' | 'cancelled';
    attendee: {
        attendee_name: string;
        attendee_email: string;
        attendee_phone: string | null;
    } | null;
    workshop: { workshop_title: string } | null;
};

type WorkshopOption = {
    workshop_code: string;
    workshop_title: string;
};

type RegistrationsPaginator = {
    data: Registration[];
    links: { url: string | null; label: string; active: boolean }[];
};

type RegistrationForm = {
    attendee_name: string;
    attendee_email: string;
    attendee_phone: string;
    workshop_code: string;
    payment_method: 'cash' | 'gcash' | 'bank_transfer';
    payment_status: 'pending' | 'paid' | 'cancelled';
};

function ViewRegistrationDialog({ registration }: { registration: Registration }) {
    return (
        <DialogContent className="sm:max-w-2xl">
            <DialogHeader>
                <DialogTitle>Registration REG-{registration.id}</DialogTitle>
                <DialogDescription>Attendee, workshop, and payment details.</DialogDescription>
            </DialogHeader>
            <dl className="grid gap-5 sm:grid-cols-2">
                <div>
                    <dt className="text-sm font-medium text-gray-500">Attendee</dt>
                    <dd className="mt-1 text-gray-900">{registration.attendee?.attendee_name ?? 'Attendee information unavailable'}</dd>
                </div>
                <div>
                    <dt className="text-sm font-medium text-gray-500">Email</dt>
                    <dd className="mt-1 text-gray-900">{registration.attendee?.attendee_email ?? 'Not available'}</dd>
                </div>
                <div>
                    <dt className="text-sm font-medium text-gray-500">Phone</dt>
                    <dd className="mt-1 text-gray-900">{registration.attendee?.attendee_phone ?? 'No phone number'}</dd>
                </div>
                <div>
                    <dt className="text-sm font-medium text-gray-500">Workshop</dt>
                    <dd className="mt-1 text-gray-900">{registration.workshop?.workshop_title ?? 'Workshop information unavailable'}</dd>
                </div>
                <div>
                    <dt className="text-sm font-medium text-gray-500">Payment method</dt>
                    <dd className="mt-1 text-gray-900 capitalize">
                        {registration.payment_method === 'bank_transfer'
                            ? 'Bank transfer'
                            : registration.payment_method === 'gcash'
                              ? 'GCash'
                              : 'Cash'}
                    </dd>
                </div>
                <div>
                    <dt className="text-sm font-medium text-gray-500">Payment status</dt>
                    <dd className="mt-1 text-gray-900 capitalize">{registration.payment_status}</dd>
                </div>
                <div>
                    <dt className="text-sm font-medium text-gray-500">Fee</dt>
                    <dd className="mt-1 text-gray-900">₱{Number(registration.registration_fee).toFixed(2)}</dd>
                </div>
                <div>
                    <dt className="text-sm font-medium text-gray-500">Registered on</dt>
                    <dd className="mt-1 text-gray-900">{new Date(registration.created_at).toLocaleDateString()}</dd>
                </div>
            </dl>
        </DialogContent>
    );
}

function EditRegistrationDialog({
    registration,
    workshops,
    onClose,
}: {
    registration: Registration;
    workshops: WorkshopOption[];
    onClose: () => void;
}) {
    const { data, setData, put, processing, errors } = useForm<RegistrationForm>({
        attendee_name: registration.attendee?.attendee_name ?? '',
        attendee_email: registration.attendee?.attendee_email ?? '',
        attendee_phone: registration.attendee?.attendee_phone ?? '',
        workshop_code: registration.workshop_code,
        payment_method: registration.payment_method,
        payment_status: registration.payment_status,
    });

    const submit: FormEventHandler = (event) => {
        event.preventDefault();
        put(`/registrations/${registration.id}`, {
            preserveScroll: true,
            onSuccess: onClose,
        });
    };

    return (
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
            <DialogHeader>
                <DialogTitle>Edit Registration</DialogTitle>
                <DialogDescription>Update attendee and payment details.</DialogDescription>
            </DialogHeader>
            <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
                <div className="grid gap-2">
                    <Label htmlFor="edit-attendee-name">Attendee name</Label>
                    <Input
                        id="edit-attendee-name"
                        value={data.attendee_name}
                        onChange={(event) => setData('attendee_name', event.target.value)}
                        autoComplete="name"
                        required
                    />
                    <InputError message={errors.attendee_name} />
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="edit-attendee-email">Email address</Label>
                    <Input
                        id="edit-attendee-email"
                        type="email"
                        value={data.attendee_email}
                        onChange={(event) => setData('attendee_email', event.target.value)}
                        autoComplete="email"
                        required
                    />
                    <InputError message={errors.attendee_email} />
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="edit-attendee-phone">Phone number (optional)</Label>
                    <Input
                        id="edit-attendee-phone"
                        type="tel"
                        value={data.attendee_phone}
                        onChange={(event) => setData('attendee_phone', event.target.value)}
                        autoComplete="tel"
                    />
                    <InputError message={errors.attendee_phone} />
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="edit-workshop-code">Workshop</Label>
                    <select
                        id="edit-workshop-code"
                        className="h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900"
                        value={data.workshop_code}
                        onChange={(event) => setData('workshop_code', event.target.value)}
                        required
                    >
                        {workshops.map((workshop) => (
                            <option key={workshop.workshop_code} value={workshop.workshop_code}>
                                {workshop.workshop_title}
                            </option>
                        ))}
                    </select>
                    <InputError message={errors.workshop_code} />
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="edit-payment-method">Payment method</Label>
                    <select
                        id="edit-payment-method"
                        className="h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900"
                        value={data.payment_method}
                        onChange={(event) => {
                            const method = event.target.value;
                            if (method === 'cash' || method === 'gcash' || method === 'bank_transfer') {
                                setData('payment_method', method);
                            }
                        }}
                        required
                    >
                        <option value="cash">Cash</option>
                        <option value="gcash">GCash</option>
                        {registration.payment_method === 'bank_transfer' && <option value="bank_transfer">Bank transfer (existing)</option>}
                    </select>
                    <InputError message={errors.payment_method} />
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="edit-payment-status">Payment status</Label>
                    <select
                        id="edit-payment-status"
                        className="h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900"
                        value={data.payment_status}
                        onChange={(event) => {
                            const status = event.target.value;
                            if (status === 'pending' || status === 'paid' || status === 'cancelled') {
                                setData('payment_status', status);
                            }
                        }}
                        required
                    >
                        <option value="pending">Pending</option>
                        <option value="paid">Paid</option>
                        <option value="cancelled">Cancelled</option>
                    </select>
                    <InputError message={errors.payment_status} />
                </div>

                <DialogFooter className="md:col-span-2">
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

export default function RegistrationsIndex({ registrations, workshops }: { registrations: RegistrationsPaginator; workshops: WorkshopOption[] }) {
    const items = registrations.data;
    const [viewingRegistration, setViewingRegistration] = useState<Registration | null>(null);
    const [editingRegistration, setEditingRegistration] = useState<Registration | null>(null);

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
                                        <button
                                            type="button"
                                            className="text-sm font-medium text-green-600 hover:underline"
                                            onClick={() => setViewingRegistration(registration)}
                                        >
                                            View
                                        </button>
                                        <button
                                            type="button"
                                            className="text-sm font-medium text-blue-600 hover:underline"
                                            onClick={() => setEditingRegistration(registration)}
                                        >
                                            Edit
                                        </button>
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

                <Dialog
                    open={viewingRegistration !== null}
                    onOpenChange={(open) => {
                        if (!open) {
                            setViewingRegistration(null);
                        }
                    }}
                >
                    {viewingRegistration && <ViewRegistrationDialog registration={viewingRegistration} />}
                </Dialog>

                <Dialog
                    open={editingRegistration !== null}
                    onOpenChange={(open) => {
                        if (!open) {
                            setEditingRegistration(null);
                        }
                    }}
                >
                    {editingRegistration && (
                        <EditRegistrationDialog
                            key={editingRegistration.id}
                            registration={editingRegistration}
                            workshops={workshops}
                            onClose={() => setEditingRegistration(null)}
                        />
                    )}
                </Dialog>
            </div>
        </AppLayout>
    );
}
