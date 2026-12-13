<?php

namespace App\Http\Controllers\Admin;

use App\Enums\VerificationStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\VerifyAchievementRequest;
use App\Models\Achievement;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class AccreditationController extends Controller
{
    public function index(Request $request): Response
    {
        $status = trim((string) $request->string('status', 'all'));
        $kind = trim((string) $request->string('kind'));
        $level = trim((string) $request->string('level'));
        $search = trim((string) $request->string('search'));

        $query = Achievement::query()
            ->with(['user:id,name,username,nim,angkatan', 'verifier:id,name']);

        if ($status !== '' && $status !== 'all') {
            $query->where('verification_status', $status);
        }

        if ($kind !== '') {
            $query->where('kind', $kind);
        }

        if ($level !== '') {
            $query->where('level', $level);
        }

        if ($search !== '') {
            $query->where(function ($q) use ($search): void {
                $q->where('title', 'like', "%{$search}%")
                    ->orWhere('organizer', 'like', "%{$search}%")
                    ->orWhereHas('user', fn ($uq) => $uq->where('name', 'like', "%{$search}%")->orWhere('nim', 'like', "%{$search}%"));
            });
        }

        return Inertia::render('Admin/Accreditation', [
            'achievements' => $query->latest('year')->latest()->paginate(15)->withQueryString(),
            'counts' => [
                'pending' => Achievement::query()->where('verification_status', VerificationStatus::Pending)->count(),
                'verified' => Achievement::query()->where('verification_status', VerificationStatus::Verified)->count(),
                'rejected' => Achievement::query()->where('verification_status', VerificationStatus::Rejected)->count(),
            ],
            'filters' => [
                'status' => $status,
                'kind' => $kind,
                'level' => $level,
                'search' => $search,
            ],
        ]);
    }

    public function verify(VerifyAchievementRequest $request, Achievement $achievement): RedirectResponse
    {
        /** @var User $user */
        $user = $request->user();
        $validated = $request->validated();

        $achievement->update([
            'verification_status' => $validated['verification_status'],
            'verification_note' => $validated['verification_note'] ?? null,
            'verified_by' => $user->id,
            'verified_at' => now(),
        ]);

        return redirect()
            ->back()
            ->with('toast', ['type' => 'success', 'message' => 'Status verifikasi prestasi/sertifikasi diperbarui.']);
    }

    public function exportCsv(): StreamedResponse
    {
        $rows = Achievement::query()
            ->where('verification_status', VerificationStatus::Verified)
            ->with('user:id,name,nim,angkatan')
            ->orderByDesc('year')
            ->get();

        return response()->streamDownload(
            function () use ($rows): void {
                $handle = fopen('php://output', 'w');
                if ($handle === false) {
                    return;
                }

                fprintf($handle, chr(0xEF).chr(0xBB).chr(0xBF));
                fputcsv($handle, ['Nama Mahasiswa', 'NIM', 'Angkatan', 'Judul Prestasi/Sertifikasi', 'Jenis', 'Tingkat', 'Penyelenggara', 'Tahun', 'Tautan Kredensial']);

                foreach ($rows as $row) {
                    $user = $row->user;
                    fputcsv($handle, [
                        $user ? $user->name : '-',
                        $user && $user->nim ? $user->nim : '-',
                        $user && $user->angkatan ? (string) $user->angkatan : '-',
                        $row->title,
                        $row->kind,
                        $row->level,
                        $row->organizer,
                        (string) $row->year,
                        $row->credential_url ?? '-',
                    ]);
                }

                fclose($handle);
            },
            'rekap-akreditasi-pilkom-'.now()->format('Y-m-d').'.csv',
            ['Content-Type' => 'text/csv; charset=UTF-8'],
        );
    }
}
