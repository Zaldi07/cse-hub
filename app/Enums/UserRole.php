<?php

namespace App\Enums;

enum UserRole: string
{
    case Umum = 'umum';
    case Mahasiswa = 'mahasiswa';
    case Dosen = 'dosen';
    case Admin = 'admin';

    public function label(): string
    {
        return match ($this) {
            self::Umum => 'Pengguna Umum',
            self::Mahasiswa => 'Mahasiswa',
            self::Dosen => 'Dosen',
            self::Admin => 'Admin Prodi',
        };
    }

    public function homePath(): string
    {
        return match ($this) {
            self::Admin => '/admin/dashboard',
            self::Dosen => '/dosen/dashboard',
            self::Mahasiswa => '/profil-saya',
            self::Umum => '/karya',
        };
    }
}
