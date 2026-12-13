<?php

namespace App\Policies;

use App\Models\Achievement;
use App\Models\User;

class AchievementPolicy
{
    public function create(User $user): bool
    {
        return $user->isMahasiswa() || $user->isAdmin();
    }

    public function update(User $user, Achievement $achievement): bool
    {
        return $user->id === $achievement->user_id || $user->isAdmin();
    }

    public function delete(User $user, Achievement $achievement): bool
    {
        return $user->id === $achievement->user_id || $user->isAdmin();
    }

    public function verify(User $user): bool
    {
        return $user->isAdmin();
    }
}
