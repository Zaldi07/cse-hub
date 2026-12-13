<?php

namespace App\Enums;

enum ApplicationStatus: string
{
    case Pending = 'pending';
    case Reviewed = 'reviewed';
    case Accepted = 'accepted';
    case Rejected = 'rejected';

    public function label(): string
    {
        return match ($this) {
            self::Pending => 'Menunggu',
            self::Reviewed => 'Ditinjau',
            self::Accepted => 'Diterima',
            self::Rejected => 'Ditolak',
        };
    }
}
