<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Throwable;

class GitHubMetadataService
{
    /**
     * @return array{stars: int, language: string|null}|null
     */
    public function fetchRepoMetadata(?string $repoUrl): ?array
    {
        if (! $repoUrl) {
            return null;
        }

        if (! preg_match('#^https?://(?:www\.)?github\.com/([^/]+)/([^/]+?)(?:\.git|/.*)?$#i', trim($repoUrl), $matches)) {
            return null;
        }

        $owner = $matches[1];
        $repo = $matches[2];

        try {
            $response = Http::timeout(4)
                ->acceptJson()
                ->withUserAgent('CSE-Hub-UPI')
                ->get("https://api.github.com/repos/{$owner}/{$repo}");

            if (! $response->successful()) {
                return null;
            }

            /** @var array<string, mixed> $data */
            $data = $response->json();

            return [
                'stars' => is_numeric($data['stargazers_count'] ?? null) ? (int) $data['stargazers_count'] : 0,
                'language' => is_string($data['language'] ?? null) ? $data['language'] : null,
            ];
        } catch (Throwable) {
            return null;
        }
    }
}
