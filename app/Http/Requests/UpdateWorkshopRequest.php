<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateWorkshopRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $code = $this->route('workshop')?->workshop_code
            ?? $this->route('workshop');

        return [
            'workshop_title' => 'required|string|max:255',
            'instructor_id' => 'required|exists:instructors,id',
            'venue_id' => 'required|exists:venues,id',
            'max_seats' => 'required|integer|min:1',
            'workshop_date' => 'required|date|after:now',
            'registration_fee' => 'required|numeric|min:0',
        ];
    }

    public function messages(): array
    {
        return [
            'workshop_title.required' => 'Workshop title is required.',
            'max_seats.required' => 'Please enter the maximum seats.',
        ];
    }
}