import AppLayout from '@/layouts/app-layout';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Head, Link, useForm } from '@inertiajs/react';
import { type FormEventHandler } from 'react';

export default function WorkshopsCreate() {
    const { data, setData, post, processing, errors } = useForm({
        workshop_code: '',
        workshop_title: '',
        instructor_name: '',
        venue_room: '',
        max_seats: '1',
        workshop_date: '',
        registration_fee: '0',
    });

    const submit: FormEventHandler = (event) => {
        event.preventDefault();
        post('/workshops');
    };

    return (
        <AppLayout>
            <Head title="Create Workshop" />
            <div className="min-h-screen bg-[#f4f6f8] p-6 text-gray-900">
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h1 className="text-xl font-bold text-gray-900">Create Workshop</h1>
                        <p className="mt-1 text-sm text-gray-600">Add a new workshop to the library schedule.</p>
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
                            <Input
                                id="workshop_code"
                                className="border-gray-300 bg-white text-gray-900 placeholder:text-gray-400"
                                value={data.workshop_code}
                                onChange={(event) => setData('workshop_code', event.target.value)}
                                maxLength={50}
                                autoCapitalize="characters"
                                required
                            />
                            <InputError message={errors.workshop_code} />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="workshop_title" className="text-gray-800">Workshop title</Label>
                            <Input
                                id="workshop_title"
                                className="border-gray-300 bg-white text-gray-900 placeholder:text-gray-400"
                                value={data.workshop_title}
                                onChange={(event) => setData('workshop_title', event.target.value)}
                                required
                            />
                            <InputError message={errors.workshop_title} />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="instructor_name" className="text-gray-800">Instructor</Label>
                            <Input
                                id="instructor_name"
                                className="border-gray-300 bg-white text-gray-900 placeholder:text-gray-400"
                                value={data.instructor_name}
                                onChange={(event) => setData('instructor_name', event.target.value)}
                                required
                            />
                            <p className="text-sm text-gray-500">An instructor with this name will be reused if one exists.</p>
                            <InputError message={errors.instructor_name} />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="venue_room" className="text-gray-800">Venue / room</Label>
                            <Input
                                id="venue_room"
                                className="border-gray-300 bg-white text-gray-900 placeholder:text-gray-400"
                                value={data.venue_room}
                                onChange={(event) => setData('venue_room', event.target.value)}
                                required
                            />
                            <p className="text-sm text-gray-500">A venue with this room name will be reused if one exists.</p>
                            <InputError message={errors.venue_room} />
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
                                {processing ? 'Creating...' : 'Create Workshop'}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
