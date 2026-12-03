import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import { type SharedData } from '@/types';
import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { type FormEventHandler, useState } from 'react';

interface Workshop {
    workshop_code: string;
    workshop_title: string;
    instructor_id: number;
    venue_id: number;
    max_seats: number;
    workshop_date: string;
    registration_fee: string | number;
    registrations_count: number;
    instructor: { instructor_name: string } | null;
    venue: { venue_room: string } | null;
}

type InstructorOption = { id: number; instructor_name: string };
type VenueOption = { id: number; venue_room: string };

interface WorkshopPagination {
    data: Workshop[];
    links: { url: string | null; label: string; active: boolean }[];
}

type WorkshopForm = {
    workshop_title: string;
    instructor_id: string;
    venue_id: string;
    max_seats: string;
    workshop_date: string;
    registration_fee: string;
};

function EditWorkshopDialog({
    workshop,
    instructors,
    venues,
    onClose,
}: {
    workshop: Workshop;
    instructors: InstructorOption[];
    venues: VenueOption[];
    onClose: () => void;
}) {
    const { data, setData, put, processing, errors } = useForm<WorkshopForm>({
        workshop_title: workshop.workshop_title,
        instructor_id: String(workshop.instructor_id),
        venue_id: String(workshop.venue_id),
        max_seats: String(workshop.max_seats),
        workshop_date: workshop.workshop_date.replace(' ', 'T').slice(0, 16),
        registration_fee: String(workshop.registration_fee),
    });

    const submit: FormEventHandler = (event) => {
        event.preventDefault();
        put(`/workshops/${workshop.workshop_code}`, {
            preserveScroll: true,
            onSuccess: onClose,
        });
    };

    return (
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
            <DialogHeader>
                <DialogTitle>Edit Workshop</DialogTitle>
                <DialogDescription>Update details for {workshop.workshop_title}.</DialogDescription>
            </DialogHeader>
            <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
                <div className="grid gap-2">
                    <Label htmlFor="edit-workshop-code">Workshop code</Label>
                    <Input id="edit-workshop-code" value={workshop.workshop_code} readOnly disabled />
                    <p className="text-sm text-gray-500">Workshop codes cannot be changed.</p>
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="edit-workshop-title">Workshop title</Label>
                    <Input
                        id="edit-workshop-title"
                        value={data.workshop_title}
                        onChange={(event) => setData('workshop_title', event.target.value)}
                        required
                    />
                    <InputError message={errors.workshop_title} />
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="edit-workshop-instructor">Instructor</Label>
                    <select
                        id="edit-workshop-instructor"
                        className="h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900"
                        value={data.instructor_id}
                        onChange={(event) => setData('instructor_id', event.target.value)}
                        required
                    >
                        {instructors.map((instructor) => (
                            <option key={instructor.id} value={instructor.id}>
                                {instructor.instructor_name}
                            </option>
                        ))}
                    </select>
                    <InputError message={errors.instructor_id} />
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="edit-workshop-venue">Venue / room</Label>
                    <select
                        id="edit-workshop-venue"
                        className="h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900"
                        value={data.venue_id}
                        onChange={(event) => setData('venue_id', event.target.value)}
                        required
                    >
                        {venues.map((venue) => (
                            <option key={venue.id} value={venue.id}>
                                {venue.venue_room}
                            </option>
                        ))}
                    </select>
                    <InputError message={errors.venue_id} />
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="edit-workshop-seats">Maximum seats</Label>
                    <Input
                        id="edit-workshop-seats"
                        type="number"
                        min="1"
                        step="1"
                        value={data.max_seats}
                        onChange={(event) => setData('max_seats', event.target.value)}
                        required
                    />
                    <InputError message={errors.max_seats} />
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="edit-workshop-date">Workshop date and time</Label>
                    <Input
                        id="edit-workshop-date"
                        type="datetime-local"
                        value={data.workshop_date}
                        onChange={(event) => setData('workshop_date', event.target.value)}
                        required
                    />
                    <InputError message={errors.workshop_date} />
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="edit-workshop-fee">Registration fee</Label>
                    <Input
                        id="edit-workshop-fee"
                        type="number"
                        min="0"
                        step="0.01"
                        value={data.registration_fee}
                        onChange={(event) => setData('registration_fee', event.target.value)}
                        required
                    />
                    <InputError message={errors.registration_fee} />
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

function ViewWorkshopDialog({ workshop }: { workshop: Workshop }) {
    return (
        <DialogContent className="sm:max-w-2xl">
            <DialogHeader>
                <DialogTitle>{workshop.workshop_title}</DialogTitle>
                <DialogDescription>Workshop details and registration capacity.</DialogDescription>
            </DialogHeader>
            <dl className="grid gap-5 sm:grid-cols-2">
                <div>
                    <dt className="text-sm font-medium text-gray-500">Workshop code</dt>
                    <dd className="mt-1 text-gray-900">{workshop.workshop_code}</dd>
                </div>
                <div>
                    <dt className="text-sm font-medium text-gray-500">Instructor</dt>
                    <dd className="mt-1 text-gray-900">{workshop.instructor?.instructor_name ?? 'Not assigned'}</dd>
                </div>
                <div>
                    <dt className="text-sm font-medium text-gray-500">Venue / room</dt>
                    <dd className="mt-1 text-gray-900">{workshop.venue?.venue_room ?? 'Not assigned'}</dd>
                </div>
                <div>
                    <dt className="text-sm font-medium text-gray-500">Date and time</dt>
                    <dd className="mt-1 text-gray-900">{new Date(workshop.workshop_date).toLocaleString()}</dd>
                </div>
                <div>
                    <dt className="text-sm font-medium text-gray-500">Registration fee</dt>
                    <dd className="mt-1 text-gray-900">₱{Number(workshop.registration_fee).toFixed(2)}</dd>
                </div>
                <div>
                    <dt className="text-sm font-medium text-gray-500">Seats</dt>
                    <dd className="mt-1 text-gray-900">
                        {workshop.registrations_count} / {workshop.max_seats} registered
                    </dd>
                </div>
            </dl>
        </DialogContent>
    );
}

export default function WorkshopsIndex({
    workshops,
    instructors,
    venues,
}: {
    workshops: WorkshopPagination;
    instructors: InstructorOption[];
    venues: VenueOption[];
}) {
    const { auth } = usePage<SharedData>().props;
    const isAdmin = auth.user.role === 'admin';
    const [viewingWorkshop, setViewingWorkshop] = useState<Workshop | null>(null);
    const [editingWorkshop, setEditingWorkshop] = useState<Workshop | null>(null);

    return (
        <AppLayout>
            <Head title="Workshops" />

            <div className="min-h-screen bg-gray-100 p-6 text-gray-900">
                <div className="mb-6 flex items-start justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Workshop List</h1>
                        <p className="text-gray-600">Available Public Library Workshops</p>
                    </div>
                    {isAdmin && (
                        <Link href="/workshops/create" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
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
                                    <tr key={workshop.workshop_code} className="border-t">
                                        <td className="p-4">{workshop.workshop_code}</td>

                                        <td className="p-4">{workshop.workshop_title}</td>

                                        <td className="p-4">{new Date(workshop.workshop_date).toLocaleDateString()}</td>

                                        <td className="p-4">₱{Number(workshop.registration_fee).toFixed(2)}</td>

                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                <button
                                                    type="button"
                                                    className="text-sm font-medium text-green-600 hover:underline"
                                                    onClick={() => setViewingWorkshop(workshop)}
                                                >
                                                    View
                                                </button>
                                                {isAdmin && (
                                                    <>
                                                        <button
                                                            type="button"
                                                            className="text-sm font-medium text-blue-600 hover:underline"
                                                            onClick={() => setEditingWorkshop(workshop)}
                                                        >
                                                            Edit
                                                        </button>
                                                        <button
                                                            type="button"
                                                            className="text-sm font-medium text-red-600 hover:underline"
                                                            onClick={() => {
                                                                if (window.confirm('Delete this workshop? Its registrations will also be deleted.')) {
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
                    open={viewingWorkshop !== null}
                    onOpenChange={(open) => {
                        if (!open) {
                            setViewingWorkshop(null);
                        }
                    }}
                >
                    {viewingWorkshop && <ViewWorkshopDialog workshop={viewingWorkshop} />}
                </Dialog>

                <Dialog
                    open={editingWorkshop !== null}
                    onOpenChange={(open) => {
                        if (!open) {
                            setEditingWorkshop(null);
                        }
                    }}
                >
                    {editingWorkshop && (
                        <EditWorkshopDialog
                            key={editingWorkshop.workshop_code}
                            workshop={editingWorkshop}
                            instructors={instructors}
                            venues={venues}
                            onClose={() => setEditingWorkshop(null)}
                        />
                    )}
                </Dialog>
            </div>
        </AppLayout>
    );
}
