<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class NotificationController extends Controller
{
    public function markAsRead(Request $request, string $notificationId): RedirectResponse
    {
        /** @var User $user */
        $user = $request->user();

        $notification = $user->notifications()->where('id', $notificationId)->first();

        if ($notification) {
            $notification->markAsRead();
            /** @var array<string, mixed> $data */
            $data = $notification->data;

            if (is_string($data['url'] ?? null) && $data['url'] !== '') {
                return redirect($data['url']);
            }
        }

        return redirect()->back();
    }

    public function markAllAsRead(Request $request): RedirectResponse
    {
        /** @var User $user */
        $user = $request->user();

        $user->unreadNotifications->markAsRead();

        return redirect()
            ->back()
            ->with('toast', ['type' => 'success', 'message' => 'Semua notifikasi ditandai sudah dibaca.']);
    }
}
