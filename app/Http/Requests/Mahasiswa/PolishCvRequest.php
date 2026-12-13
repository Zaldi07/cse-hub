<?php

namespace App\Http\Requests\Mahasiswa;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class PolishCvRequest extends FormRequest
{
    public function authorize(): bool
    {
        $user = $this->user();

        return $user !== null && ($user->isMahasiswa() || $user->isAdmin());
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'lang' => ['required', 'string', Rule::in(['id', 'en'])],
            'target_role' => ['nullable', 'string', 'max:150'],
            'summary' => ['nullable', 'string', 'max:2000'],
            'skills' => ['array'],
            'skills.*' => ['string', 'max:80'],
            'experiences' => ['array'],
            'experiences.*' => ['string', 'max:400'],
            'projects' => ['array'],
            'projects.*' => ['string', 'max:400'],
            'organizations' => ['array'],
            'organizations.*' => ['string', 'max:400'],
        ];
    }
}
