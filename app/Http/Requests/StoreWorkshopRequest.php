<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreWorkshopRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        $code = $this->input('workshop_code');

        if (is_string($code)) {
            $this->merge(['workshop_code' => strtoupper(trim($code))]);
        }
    }

    public function rules(): array
    {
        return [
            'workshop_code' => 'required|string|max:50|unique:workshops,workshop_code',
            'workshop_title' => 'required|string|max:255',
            'instructor_id' => 'nullable|required_without:instructor_name|exists:instructors,id',
            'instructor_name' => 'nullable|required_without:instructor_id|string|max:255',
            'venue_id' => 'nullable|required_without:venue_room|exists:venues,id',
            'venue_room' => 'nullable|required_without:venue_id|string|max:255',
            'max_seats' => 'required|integer|min:1',
            'workshop_date' => 'required|date|after:now',
            'registration_fee' => 'required|numeric|min:0',
        ];
    }

    public function messages(): array
    {
        return [
            'workshop_code.unique' => 'Workshop code already exists.',
            'instructor_name.required_without' => 'Enter an instructor name.',
            'venue_room.required_without' => 'Enter a venue.',
            'max_seats.min' => 'Maximum seats must be at least 1.',
            'workshop_date.after' => 'Workshop date must be in the future.',
        ];
    }
}