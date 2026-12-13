<?php

namespace App\Policies;

use App\Models\Organization;
use App\Models\User;

class OrganizationPolicy
{
    public function update(User $user, Organization $organization): bool
    {
        return $user->id === $organization->user_id || $user->isAdmin();
    }

    public function delete(User $user, Organization $organization): bool
    {
        return $user->id === $organization->user_id || $user->isAdmin();
    }
}
