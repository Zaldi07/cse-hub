<?php

namespace App\Http\Requests\Admin;

use App\Enums\UserRole;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreMasterUserRequest extends FormRequest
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
            'name' => ['required', 'string', 'max:150'],
            'email' => ['required', 'email', 'max:150', 'unique:users,email'],
            'role' => ['required', Rule::in([UserRole::Mahasiswa->value, UserRole::Dosen->value])],
            'nim' => ['nullable', 'string', 'max:20', 'unique:users,nim'],
            'nip' => ['nullable', 'string', 'max:30', 'unique:users,nip'],
            'angkatan' => ['nullable', 'integer', 'min:2015', 'max:2030'],
            'password' => ['required', 'string', 'min:8'],
        ];
    }
}
