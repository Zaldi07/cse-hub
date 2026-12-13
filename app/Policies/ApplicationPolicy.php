<?php

namespace App\Policies;

use App\Models\Application;
use App\Models\User;

class ApplicationPolicy
{
    public function review(User $user, Application $application): bool
    {
        if ($user->isAdmin()) {
            return true;
        }

        return $user->isDosen() && $application->opportunity?->created_by === $user->id;
    }
}
