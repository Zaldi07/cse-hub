<?php

namespace App\Http\Requests\Dosen;

use App\Enums\CurationStatus;
use App\Models\Work;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class CurateWorkRequest extends FormRequest
{
    public function authorize(): bool
    {
        /** @var Work|null $work */
        $work = $this->route('work');

        return $work !== null && ($this->user()?->can('curate', $work) ?? false);
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'status' => ['required', Rule::in([CurationStatus::Approved->value, CurationStatus::Rejected->value])],
            'curation_note' => [
                Rule::requiredIf(fn () => $this->input('status') === CurationStatus::Rejected->value),
                'nullable',
                'string',
                'max:1000',
            ],
        ];
    }
}
