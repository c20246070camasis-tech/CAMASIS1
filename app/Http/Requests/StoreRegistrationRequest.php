<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreRegistrationRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'attendee_name' => 'required|string|max:255',
            'attendee_email' => 'required|email|max:255',
            'attendee_phone' => 'nullable|string|max:30',
            'workshop_code' => 'required|exists:workshops,workshop_code',
            'payment_method' => 'required|in:cash,gcash',
            'payment_status' => 'required|in:pending,paid,cancelled',
        ];
    }

    public function messages(): array
    {
        return [
            'attendee_email.email' => 'Enter a valid email address.',
            'workshop_code.exists' => 'Selected workshop does not exist.',
            'payment_method.in' => 'Select a valid payment method.',
            'payment_status.in' => 'Invalid payment status.',
        ];
    }
}