import AppLayout from '@/layouts/app-layout';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Head, Link, useForm } from '@inertiajs/react';
import { type FormEventHandler } from 'react';

type WorkshopOption = {
    workshop_code: string;
    workshop_title: string;
};

type Registration = {
    id: number;
    workshop_code: string;
    payment_method: 'cash' | 'gcash' | 'bank_transfer';
    payment_status: 'pending' | 'paid' | 'cancelled';
    attendee: {
        attendee_name: string;
        attendee_email: string;
        attendee_phone: string | null;
    } | null;
};

type RegistrationForm = {
    attendee_name: string;
    attendee_email: string;
    attendee_phone: string;
    workshop_code: string;
    payment_method: 'cash' | 'gcash' | 'bank_transfer';
    payment_status: 'pending' | 'paid' | 'cancelled';
};

export default function RegistrationsEdit({
    registration,
    workshops,
}: {
    registration: Registration;
    workshops: WorkshopOption[];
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
        put(`/registrations/${registration.id}`);
    };

    return (
        <AppLayout>
            <Head title="Edit Registration" />
            <div className="min-h-screen bg-[#f4f6f8] p-6 text-gray-900">
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h1 className="text-xl font-bold text-gray-900">Edit Registration</h1>
                        <p className="mt-1 text-sm text-gray-600">Update registration information.</p>
                    </div>
                    <Link
                        href="/registrations"
                        className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50"
                    >
                        Back to registrations
                    </Link>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                    {workshops.length === 0 ? (
                        <p className="text-gray-500">No workshops are available for this registration.</p>
                    ) : (
                        <form onSubmit={submit} className="grid gap-5 md:grid-cols-2">
                            <div className="grid gap-2">
                                <Label htmlFor="attendee_name" className="text-gray-800">Attendee name</Label>
                                <Input
                                    id="attendee_name"
                                    className="border-gray-300 bg-white text-gray-900"
                                    value={data.attendee_name}
                                    onChange={(event) => setData('attendee_name', event.target.value)}
                                    autoComplete="name"
                                    required
                                />
                                <InputError message={errors.attendee_name} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="payment_method" className="text-gray-800">Payment method</Label>
                                <select
                                    id="payment_method"
                                    className="h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500"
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
                                    {registration.payment_method === 'bank_transfer' && (
                                        <option value="bank_transfer">Bank transfer (existing)</option>
                                    )}
                                </select>
                                <InputError message={errors.payment_method} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="attendee_email" className="text-gray-800">Email address</Label>
                                <Input
                                    id="attendee_email"
                                    className="border-gray-300 bg-white text-gray-900"
                                    type="email"
                                    value={data.attendee_email}
                                    onChange={(event) => setData('attendee_email', event.target.value)}
                                    autoComplete="email"
                                    required
                                />
                                <InputError message={errors.attendee_email} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="attendee_phone" className="text-gray-800">Phone number (optional)</Label>
                                <Input
                                    id="attendee_phone"
                                    className="border-gray-300 bg-white text-gray-900"
                                    type="tel"
                                    value={data.attendee_phone}
                                    onChange={(event) => setData('attendee_phone', event.target.value)}
                                    autoComplete="tel"
                                />
                                <InputError message={errors.attendee_phone} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="workshop_code" className="text-gray-800">Workshop</Label>
                                <select
                                    id="workshop_code"
                                    className="h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500"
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
                                <Label htmlFor="payment_status" className="text-gray-800">Payment status</Label>
                                <select
                                    id="payment_status"
                                    className="h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500"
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

                            <div className="flex items-end md:col-span-2">
                                <Button type="submit" disabled={processing} className="bg-blue-600 text-white hover:bg-blue-700">
                                    {processing ? 'Saving...' : 'Save Changes'}
                                </Button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
