<?php

namespace App\Http\Requests\Mahasiswa;

use App\Models\WorkExperience;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateWorkExperienceRequest extends FormRequest
{
    public function authorize(): bool
    {
        /** @var WorkExperience|null $experience */
        $experience = $this->route('workExperience');

        return $this->user() !== null
            && $experience !== null
            && $this->user()->can('update', $experience);
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'role' => ['required', 'string', 'max:150'],
            'company' => ['required', 'string', 'max:150'],
            'employment_type' => ['required', 'string', Rule::in(['magang', 'penuh_waktu', 'paruh_waktu', 'asisten', 'freelance'])],
            'location' => ['nullable', 'string', 'max:120'],
            'start_date' => ['required', 'date'],
            'end_date' => ['nullable', 'date', 'after_or_equal:start_date'],
            'is_current' => ['boolean'],
            'description' => ['nullable', 'string', 'max:3000'],
        ];
    }
}
