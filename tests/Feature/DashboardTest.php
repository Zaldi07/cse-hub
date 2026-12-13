<?php

use App\Models\User;

test('guests are redirected to the login page', function () {
    $response = $this->get(route('dashboard'));
    $response->assertRedirect(route('login'));
});

test('authenticated users are dispatched to their role home path', function () {
    $admin = User::factory()->admin()->create();
    $this->actingAs($admin)
        ->get(route('dashboard'))
        ->assertRedirect('/admin/dashboard');

    $dosen = User::factory()->dosen()->create();
    $this->actingAs($dosen)
        ->get(route('dashboard'))
        ->assertRedirect('/dosen/dashboard');

    $mahasiswa = User::factory()->mahasiswa()->create();
    $this->actingAs($mahasiswa)
        ->get(route('dashboard'))
        ->assertRedirect('/profil-saya');
});
