<?php

namespace App\Http\Controllers\Mahasiswa;

use App\Http\Controllers\Controller;
use App\Http\Requests\Mahasiswa\PolishCvRequest;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Http;

class CvAiController extends Controller
{
    public function polish(PolishCvRequest $request): JsonResponse
    {
        $apiKey = (string) config('services.gemini.api_key', '');
        if ($apiKey === '') {
            return response()->json([
                'message' => 'GEMINI_API_KEY belum dikonfigurasi di file .env. Dapatkan API key gratis di Google AI Studio (aistudio.google.com) lalu tambahkan GEMINI_API_KEY ke .env.',
            ], 422);
        }

        $validated = $request->validated();
        $lang = $validated['lang'] === 'en' ? 'English' : 'Bahasa Indonesia profesional';
        $targetRole = $validated['target_role'] ?: 'Software Engineer / Pendidikan Ilmu Komputer';
        $currentSummary = $validated['summary'] ?: '-';
        $skills = implode(', ', $validated['skills'] ?? []);
        $experiences = implode('; ', $validated['experiences'] ?? []);
        $projects = implode('; ', $validated['projects'] ?? []);
        $organizations = implode('; ', $validated['organizations'] ?? []);

        $prompt = <<<PROMPT
Anda adalah konsultan karier ATS (Applicant Tracking System) untuk mahasiswa Pendidikan Ilmu Komputer.
Berdasarkan data profil berikut:
- Target Peran: {$targetRole}
- Ringkasan Saat Ini: {$currentSummary}
- Keahlian: {$skills}
- Pengalaman Kerja: {$experiences}
- Proyek/Karya: {$projects}
- Organisasi: {$organizations}

Buat keluaran JSON valid dengan struktur PERSIS seperti ini dalam bahasa {$lang}:
{
  "summary": "Ringkasan profil profesional 2-3 kalimat yang padat, natural, tidak klise, dan kaya kata kunci ATS sesuai target peran.",
  "suggested_skills": ["maksimal 5 keahlian/keyword ATS relevan yang belum ada di daftar keahlian"],
  "tips": ["2 sampai 3 saran singkat dan konkret untuk meningkatkan skor ATS CV ini"]
}
PROMPT;

        $model = (string) config('services.gemini.model', 'gemini-3.5-flash-lite');
        $endpoint = sprintf(
            'https://generativelanguage.googleapis.com/v1beta/models/%s:generateContent',
            urlencode($model)
        );

        try {
            $response = Http::timeout(25)
                ->withHeaders([
                    'x-goog-api-key' => $apiKey,
                    'Content-Type' => 'application/json',
                ])
                ->post($endpoint, [
                    'contents' => [
                        [
                            'parts' => [
                                ['text' => $prompt],
                            ],
                        ],
                    ],
                    'generationConfig' => [
                        'responseMimeType' => 'application/json',
                        'temperature' => 0.4,
                    ],
                ]);
        } catch (\Throwable) {
            return response()->json([
                'message' => 'Gagal menghubungi layanan Gemini AI. Periksa koneksi internet server lalu coba lagi.',
            ], 502);
        }

        if (! $response->successful()) {
            $errorMessage = $response->json('error.message') ?? 'Permintaan ke Gemini API ditolak.';

            return response()->json([
                'message' => 'Gemini API error: '.$errorMessage,
            ], 502);
        }

        $rawText = (string) ($response->json('candidates.0.content.parts.0.text') ?? '');
        $decoded = json_decode($rawText, true);

        if (! is_array($decoded) || ! isset($decoded['summary'])) {
            return response()->json([
                'message' => 'Respons Gemini AI tidak dapat diproses. Silakan coba lagi.',
            ], 502);
        }

        return response()->json([
            'summary' => (string) $decoded['summary'],
            'suggested_skills' => array_values(array_filter(
                is_array($decoded['suggested_skills'] ?? null) ? $decoded['suggested_skills'] : [],
                fn (mixed $item): bool => is_string($item) && trim($item) !== ''
            )),
            'tips' => array_values(array_filter(
                is_array($decoded['tips'] ?? null) ? $decoded['tips'] : [],
                fn (mixed $item): bool => is_string($item) && trim($item) !== ''
            )),
        ]);
    }
}
