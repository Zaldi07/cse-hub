<?php

namespace App\Policies;

use App\Enums\CurationStatus;
use App\Models\User;
use App\Models\Work;

class WorkPolicy
{
    public function view(?User $user, Work $work): bool
    {
        if ($work->status === CurationStatus::Approved) {
            return true;
        }

        if (! $user) {
            return false;
        }

        return $user->id === $work->user_id || $user->isDosen() || $user->isAdmin();
    }

    public function create(User $user): bool
    {
        return $user->isMahasiswa() || $user->isAdmin();
    }

    public function update(User $user, Work $work): bool
    {
        return $user->id === $work->user_id || $user->isAdmin();
    }

    public function delete(User $user, Work $work): bool
    {
        return $user->id === $work->user_id || $user->isAdmin();
    }

    public function curate(User $user, ?Work $work = null): bool
    {
        if ($user->isAdmin()) {
            return true;
        }

        if (! $user->isDosen()) {
            return false;
        }

        if ($work === null) {
            return true;
        }

        return $work->supervisor_id === null || $work->supervisor_id === $user->id;
    }

    public function download(User $user, Work $work): bool
    {
        if ($work->status === CurationStatus::Approved) {
            return true;
        }

        return $user->id === $work->user_id || $user->isDosen() || $user->isAdmin();
    }
}
