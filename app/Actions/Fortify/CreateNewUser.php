<?php

namespace App\Actions\Fortify;

use App\Concerns\PasswordValidationRules;
use App\Concerns\ProfileValidationRules;
use App\Enums\UserRole;
use App\Models\User;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Laravel\Fortify\Contracts\CreatesNewUsers;

class CreateNewUser implements CreatesNewUsers
{
    use PasswordValidationRules, ProfileValidationRules;

    /**
     * Validate and create a newly registered user.
     *
     * @param  array<string, string>  $input
     */
    public function create(array $input): User
    {
        Validator::make($input, [
            ...$this->profileRules(),
            'account_type' => ['nullable', 'string', Rule::in(['mahasiswa', 'umum'])],
            'nim' => ['nullable', 'string', 'max:30'],
            'angkatan' => ['nullable', 'integer', 'min:2000', 'max:2100'],
            'password' => $this->passwordRules(),
        ])->validate();

        $baseUsername = Str::slug($input['name']) ?: 'pengguna';
        $username = $baseUsername;
        $suffix = 1;

        while (User::where('username', $username)->exists()) {
            $username = "{$baseUsername}-{$suffix}";
            $suffix++;
        }

        $isMahasiswa = ($input['account_type'] ?? 'umum') === 'mahasiswa';

        $user = User::create([
            'name' => $input['name'],
            'username' => $username,
            'role' => $isMahasiswa ? UserRole::Mahasiswa : UserRole::Umum,
            'nim' => $isMahasiswa && ! empty($input['nim']) ? trim($input['nim']) : null,
            'angkatan' => $isMahasiswa && ! empty($input['angkatan']) ? (int) $input['angkatan'] : null,
            'email' => $input['email'],
            'password' => $input['password'],
        ]);

        $user->forceFill([
            'email_verified_at' => now(),
        ])->save();

        return $user;
    }
}
