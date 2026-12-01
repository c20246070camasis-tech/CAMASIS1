import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Head, Link, router } from '@inertiajs/react';

type Registration = {
    id: number;
    registration_fee: string | number;
    payment_method: 'cash' | 'gcash' | 'bank_transfer';
    payment_status: 'pending' | 'paid' | 'cancelled';
    created_at: string;
    attendee: {
        attendee_name: string;
        attendee_email: string;
        attendee_phone: string | null;
    } | null;
    workshop: {
        workshop_title: string;
    } | null;
};

export default function RegistrationsShow({ registration }: { registration: Registration }) {
    return (
        <AppLayout>
            <Head title="Registration Details" />
            <div className="min-h-screen bg-gray-100 p-6">
                <div className="mb-4 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">Registration Details</h1>
                        <p className="text-gray-600">Registration details for this workshop.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Link href="/registrations" className="text-sm font-medium text-green-600 hover:underline">
                            Back to registrations
                        </Link>
                        <Link
                            href={`/registrations/${registration.id}/edit`}
                            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                        >
                            Edit
                        </Link>
                        <Button
                            type="button"
                            variant="destructive"
                            onClick={() => {
                                if (window.confirm('Delete this registration?')) {
                                    router.delete(`/registrations/${registration.id}`);
                                }
                            }}
                        >
                            Delete
                        </Button>
                    </div>
                </div>

                <div className="grid gap-4 rounded-xl bg-white p-6 shadow">
                    <div>
                        <h2 className="font-semibold text-gray-800">Attendee</h2>
                        <p className="text-gray-600">{registration.attendee?.attendee_name ?? 'Attendee information unavailable'}</p>
                        <p className="text-gray-600">{registration.attendee?.attendee_email ?? ''}</p>
                        <p className="text-gray-600">{registration.attendee?.attendee_phone ?? 'No phone number'}</p>
                    </div>
                    <div>
                        <h2 className="font-semibold text-gray-800">Workshop</h2>
                        <p className="text-gray-600">{registration.workshop?.workshop_title ?? 'Workshop information unavailable'}</p>
                    </div>
                    <div>
                        <h2 className="font-semibold text-gray-800">Payment</h2>
                        <p className="text-gray-600">
                            Method: {registration.payment_method === 'bank_transfer' ? 'Bank transfer' : registration.payment_method === 'gcash' ? 'GCash' : 'Cash'}
                        </p>
                        <p className="text-gray-600">Status: {registration.payment_status}</p>
                        <p className="text-gray-600">Fee: ₱{Number(registration.registration_fee).toFixed(2)}</p>
                    </div>
                    <p className="text-sm text-gray-500">Registered on {new Date(registration.created_at).toLocaleDateString()}</p>
                </div>
            </div>
        </AppLayout>
    );
}
