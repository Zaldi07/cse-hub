<?php

namespace App\Enums;

enum WorkType: string
{
    case AplikasiWeb = 'aplikasi_web';
    case MediaSkripsi = 'media_skripsi';
    case GimEdukasi = 'gim_edukasi';
    case UiUx = 'ui_ux';
    case Riset = 'riset';

    public function label(): string
    {
        return match ($this) {
            self::AplikasiWeb => 'Aplikasi Web',
            self::MediaSkripsi => 'Media Skripsi',
            self::GimEdukasi => 'Gim Edukasi',
            self::UiUx => 'Desain UI/UX',
            self::Riset => 'Proyek Riset',
        };
    }
}
