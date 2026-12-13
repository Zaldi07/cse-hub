<?php

namespace App\Enums;

enum OpportunityType: string
{
    case Asprak = 'asprak';
    case Alumni = 'alumni';

    public function label(): string
    {
        return match ($this) {
            self::Asprak => 'Asisten Praktikum',
            self::Alumni => 'Loker Alumni',
        };
    }
}
