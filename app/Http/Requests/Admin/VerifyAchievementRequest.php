<?php

namespace App\Http\Requests\Admin;

use App\Enums\VerificationStatus;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class VerifyAchievementRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->isAdmin() ?? false;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'verification_status' => [
                'required',
                Rule::in([VerificationStatus::Verified->value, VerificationStatus::Rejected->value]),
            ],
            'verification_note' => ['nullable', 'string', 'max:1000'],
        ];
    }
}
