<?php

namespace App\Http\Requests\Public;

use App\Models\Opportunity;
use Illuminate\Foundation\Http\FormRequest;

class ApplyOpportunityRequest extends FormRequest
{
    public function authorize(): bool
    {
        /** @var Opportunity|null $opportunity */
        $opportunity = $this->route('opportunity');

        return $opportunity !== null && ($this->user()?->can('apply', $opportunity) ?? false);
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'motivation' => ['nullable', 'string', 'max:1500'],
        ];
    }
}
