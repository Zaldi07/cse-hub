<?php

namespace App\Http\Requests\Dosen;

use App\Enums\ApplicationStatus;
use App\Models\Application;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ReviewApplicationRequest extends FormRequest
{
    public function authorize(): bool
    {
        /** @var Application|null $application */
        $application = $this->route('application');

        return $application !== null && ($this->user()?->can('review', $application) ?? false);
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'status' => [
                'required',
                Rule::in([
                    ApplicationStatus::Reviewed->value,
                    ApplicationStatus::Accepted->value,
                    ApplicationStatus::Rejected->value,
                ]),
            ],
            'reviewer_note' => ['nullable', 'string', 'max:1000'],
        ];
    }
}
