<?php

namespace App\Models;

use App\Enums\CurationStatus;
use App\Enums\WorkType;
use Database\Factories\WorkFactory;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $user_id
 * @property int|null $category_id
 * @property int|null $supervisor_id
 * @property string $title
 * @property string $slug
 * @property WorkType $type
 * @property bool $is_thesis
 * @property string|null $summary
 * @property string $description
 * @property string|null $thumbnail_path
 * @property string|null $media_file_path
 * @property string|null $demo_url
 * @property string|null $repo_url
 * @property string|null $primary_language
 * @property int $github_stars
 * @property Carbon|null $github_synced_at
 * @property CurationStatus $status
 * @property string|null $curation_note
 * @property int|null $curated_by
 * @property Carbon|null $curated_at
 * @property int $downloads_count
 */
class Work extends Model
{
    /** @use HasFactory<WorkFactory> */
    use HasFactory;

    /** @var list<string> */
    protected $fillable = [
        'user_id',
        'category_id',
        'supervisor_id',
        'title',
        'slug',
        'type',
        'is_thesis',
        'summary',
        'description',
        'thumbnail_path',
        'media_file_path',
        'demo_url',
        'repo_url',
        'primary_language',
        'github_stars',
        'github_synced_at',
        'status',
        'curation_note',
        'curated_by',
        'curated_at',
        'downloads_count',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'type' => WorkType::class,
            'is_thesis' => 'boolean',
            'github_stars' => 'integer',
            'github_synced_at' => 'datetime',
            'status' => CurationStatus::class,
            'curated_at' => 'datetime',
            'downloads_count' => 'integer',
        ];
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * @return BelongsTo<Category, $this>
     */
    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function supervisor(): BelongsTo
    {
        return $this->belongsTo(User::class, 'supervisor_id');
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function curator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'curated_by');
    }

    /**
     * @return HasMany<Review, $this>
     */
    public function reviews(): HasMany
    {
        return $this->hasMany(Review::class);
    }

    /**
     * @param  Builder<Work>  $query
     * @return Builder<Work>
     */
    public function scopeApproved(Builder $query): Builder
    {
        return $query->where('status', CurationStatus::Approved);
    }
}
