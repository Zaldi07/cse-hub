<?php

namespace App\Enums;

enum CurationStatus: string
{
    case Pending = 'pending';
    case Approved = 'approved';
    case Rejected = 'rejected';

    public function label(): string
    {
        return match ($this) {
            self::Pending => 'Menunggu Kurasi',
            self::Approved => 'Disetujui',
            self::Rejected => 'Perlu Revisi',
        };
    }
}
