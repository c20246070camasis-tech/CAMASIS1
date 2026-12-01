import AppLayout from '@/layouts/app-layout';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Head, Link, useForm } from '@inertiajs/react';
import { type FormEventHandler } from 'react';

type Workshop = {
    workshop_code: string;
    workshop_title: string;
    instructor_id: number;
    venue_id: number;
    max_seats: number;
    workshop_date: string;
    registration_fee: string | number;
};

type InstructorOption = { id: number; instructor_name: string };
type VenueOption = { id: number; venue_room: string };

export default function WorkshopsEdit({
    workshop,
    instructors,
    venues,
}: {
    workshop: Workshop;
    instructors: InstructorOption[];
    venues: VenueOption[];
}) {
    const { data, setData, put, processing, errors } = useForm({
        workshop_title: workshop.workshop_title,
        instructor_id: String(workshop.instructor_id),
        venue_id: String(workshop.venue_id),
        max_seats: String(workshop.max_seats),
        workshop_date: workshop.workshop_date.replace(' ', 'T').slice(0, 16),
        registration_fee: String(workshop.registration_fee),
    });

    const submit: FormEventHandler = (event) => {
        event.preventDefault();
        put(`/workshops/${workshop.workshop_code}`);
    };

    return (
        <AppLayout>
            <Head title={`Edit ${workshop.workshop_title}`} />
            <div className="min-h-screen bg-[#f4f6f8] p-6 text-gray-900">
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h1 className="text-xl font-bold text-gray-900">Edit Workshop</h1>
                        <p className="mt-1 text-sm text-gray-600">Update workshop details.</p>
                    </div>
                    <Link
                        href="/workshops"
                        className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50"
                    >
                        Back to workshops
                    </Link>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                    <form onSubmit={submit} className="grid gap-5 md:grid-cols-2">
                        <div className="grid gap-2">
                            <Label htmlFor="workshop_code" className="text-gray-800">Workshop code</Label>
                            <Input id="workshop_code" className="border-gray-300 bg-gray-50 text-gray-900" value={workshop.workshop_code} readOnly />
                            <p className="text-sm text-gray-500">Workshop codes cannot be changed after creation.</p>
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="workshop_title" className="text-gray-800">Workshop title</Label>
                            <Input
                                id="workshop_title"
                                className="border-gray-300 bg-white text-gray-900"
                                value={data.workshop_title}
                                onChange={(event) => setData('workshop_title', event.target.value)}
                                required
                            />
                            <InputError message={errors.workshop_title} />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="instructor_id" className="text-gray-800">Instructor</Label>
                            <select
                                id="instructor_id"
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
                            <Label htmlFor="venue_id" className="text-gray-800">Venue / room</Label>
                            <select
                                id="venue_id"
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
                            <Label htmlFor="max_seats" className="text-gray-800">Maximum seats</Label>
                            <Input
                                id="max_seats"
                                className="border-gray-300 bg-white text-gray-900"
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
                            <Label htmlFor="workshop_date" className="text-gray-800">Workshop date and time</Label>
                            <Input
                                id="workshop_date"
                                className="border-gray-300 bg-white text-gray-900"
                                type="datetime-local"
                                value={data.workshop_date}
                                onChange={(event) => setData('workshop_date', event.target.value)}
                                required
                            />
                            <InputError message={errors.workshop_date} />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="registration_fee" className="text-gray-800">Registration fee</Label>
                            <Input
                                id="registration_fee"
                                className="border-gray-300 bg-white text-gray-900"
                                type="number"
                                min="0"
                                step="0.01"
                                value={data.registration_fee}
                                onChange={(event) => setData('registration_fee', event.target.value)}
                                required
                            />
                            <InputError message={errors.registration_fee} />
                        </div>

                        <div className="flex items-end md:col-span-2">
                            <Button type="submit" disabled={processing} className="bg-blue-600 text-white hover:bg-blue-700">
                                {processing ? 'Saving...' : 'Save Changes'}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
