<?php

namespace App\Policies;

use App\Models\Opportunity;
use App\Models\User;

class OpportunityPolicy
{
    public function create(User $user): bool
    {
        return $user->isDosen() || $user->isAdmin();
    }

    public function update(User $user, Opportunity $opportunity): bool
    {
        return $user->isAdmin() || ($user->isDosen() && $opportunity->created_by === $user->id);
    }

    public function delete(User $user, Opportunity $opportunity): bool
    {
        return $user->isAdmin() || ($user->isDosen() && $opportunity->created_by === $user->id);
    }

    public function apply(User $user, Opportunity $opportunity): bool
    {
        return $user->isMahasiswa() && $opportunity->is_open;
    }
}
