<?php

namespace App\Http\Requests\Mahasiswa;

use App\Enums\UserRole;
use App\Enums\WorkType;
use App\Models\Work;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateWorkRequest extends FormRequest
{
    public function authorize(): bool
    {
        /** @var Work|null $work */
        $work = $this->route('work');

        return $work !== null && ($this->user()?->can('update', $work) ?? false);
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:160'],
            'category_id' => ['required', 'integer', 'exists:categories,id'],
            'supervisor_id' => [
                'required',
                'integer',
                Rule::exists('users', 'id')->where('role', UserRole::Dosen->value),
            ],
            'type' => ['required', Rule::enum(WorkType::class)],
            'is_thesis' => ['boolean'],
            'summary' => ['nullable', 'string', 'max:280'],
            'description' => ['required', 'string', 'max:5000'],
            'demo_url' => ['nullable', 'url', 'max:255'],
            'repo_url' => ['nullable', 'url', 'max:255'],
            'primary_language' => ['nullable', 'string', 'max:60'],
            'thumbnail' => ['nullable', 'image', 'max:2048'],
            'media_file' => ['nullable', 'file', 'mimes:zip,pdf,rar,7z,html,exe,apk', 'max:20480'],
        ];
    }
}
