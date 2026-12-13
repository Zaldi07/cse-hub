<?php

namespace Database\Factories;

use App\Models\Organization;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Organization>
 */
class OrganizationFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'name' => 'BEM Kemakom FPMIPA UPI',
            'position' => 'Staf Departemen Riset & Teknologi',
            'location' => 'Bandung',
            'start_date' => '2024-01-01',
            'end_date' => '2024-12-31',
            'is_current' => false,
            'description' => "Mengelola program pelatihan pemrograman untuk 120+ mahasiswa baru.\nMengoordinasikan kegiatan hackathon tingkat prodi.",
        ];
    }
}
