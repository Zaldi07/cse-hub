<?php

namespace App\Http\Requests\Mahasiswa;

use App\Models\Achievement;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreAchievementRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('create', Achievement::class) ?? false;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:180'],
            'organizer' => ['required', 'string', 'max:150'],
            'kind' => ['required', Rule::in(['prestasi', 'sertifikasi'])],
            'level' => ['required', Rule::in(['internasional', 'nasional', 'provinsi', 'kampus'])],
            'year' => ['required', 'integer', 'min:2015', 'max:2030'],
            'credential_url' => ['nullable', 'url', 'max:255'],
            'certificate' => ['nullable', 'file', 'mimes:pdf,jpg,jpeg,png', 'max:5120'],
        ];
    }
}
