<?php

use Laravel\Fortify\Features;

beforeEach(function () {
    $this->skipUnlessFortifyHas(Features::registration());
});

test('registration screen can be rendered', function () {
    $response = $this->get(route('register'));

    $response->assertOk();
});

test('new users can register', function () {
    $response = $this->post(route('register.store'), [
        'name' => 'Test User',
        'email' => 'test@example.com',
        'password' => 'password',
        'password_confirmation' => 'password',
    ]);

    $this->assertAuthenticated();
    expect(auth()->user()->hasVerifiedEmail())->toBeTrue();
    $response->assertRedirect('/karya');
});

test('new mahasiswa users can register and immediately open their portfolio without email verification', function () {
    $response = $this->post(route('register.store'), [
        'account_type' => 'mahasiswa',
        'name' => 'Mahasiswa Baru',
        'nim' => '2309991',
        'angkatan' => 2023,
        'email' => 'maba@upi.edu',
        'password' => 'password',
        'password_confirmation' => 'password',
    ]);

    $this->assertAuthenticated();
    expect(auth()->user()->hasVerifiedEmail())->toBeTrue();
    $response->assertRedirect('/profil-saya');
});
