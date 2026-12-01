<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateRegistrationRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $registration = $this->route('registration');
        $paymentMethods = ['cash', 'gcash'];

        if ($registration?->payment_method === 'bank_transfer') {
            $paymentMethods[] = 'bank_transfer';
        }

        return [
            'attendee_name' => 'required|string|max:255',
            'attendee_email' => 'required|email|max:255',
            'attendee_phone' => 'nullable|string|max:30',
            'workshop_code' => 'required|exists:workshops,workshop_code',
            'payment_method' => ['required', Rule::in($paymentMethods)],
            'payment_status' => 'required|in:pending,paid,cancelled',
        ];
    }

    public function messages(): array
    {
        return [
            'attendee_name.required' => 'Attendee name is required.',
            'attendee_email.required' => 'Email is required.',
            'workshop_code.required' => 'Please select a workshop.',
            'payment_method.in' => 'Select a valid payment method.',
        ];
    }
}