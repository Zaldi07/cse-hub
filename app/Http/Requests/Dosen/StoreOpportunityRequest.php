<?php

namespace App\Http\Requests\Dosen;

use App\Enums\OpportunityType;
use App\Models\Opportunity;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreOpportunityRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('create', Opportunity::class) ?? false;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'type' => ['required', Rule::enum(OpportunityType::class)],
            'title' => ['required', 'string', 'max:160'],
            'organization' => ['required', 'string', 'max:150'],
            'course_name' => ['nullable', 'string', 'max:150'],
            'location' => ['nullable', 'string', 'max:120'],
            'highlight' => ['nullable', 'string', 'max:120'],
            'quota' => ['nullable', 'integer', 'min:1', 'max:100'],
            'tags' => ['nullable', 'string', 'max:255'],
            'description' => ['required', 'string', 'max:3000'],
            'requirements' => ['nullable', 'string', 'max:2000'],
            'external_url' => ['nullable', 'url', 'max:255'],
            'deadline' => ['nullable', 'date'],
        ];
    }
}
