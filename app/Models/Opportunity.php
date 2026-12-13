<?php

namespace App\Models;

use App\Enums\OpportunityType;
use Database\Factories\OpportunityFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Opportunity extends Model
{
    /** @use HasFactory<OpportunityFactory> */
    use HasFactory;

    /** @var list<string> */
    protected $fillable = [
        'created_by',
        'type',
        'title',
        'slug',
        'organization',
        'course_name',
        'location',
        'highlight',
        'quota',
        'tags',
        'description',
        'requirements',
        'external_url',
        'deadline',
        'is_open',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'type' => OpportunityType::class,
            'quota' => 'integer',
            'tags' => 'array',
            'deadline' => 'date',
            'is_open' => 'boolean',
        ];
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    /**
     * @return HasMany<Application, $this>
     */
    public function applications(): HasMany
    {
        return $this->hasMany(Application::class);
    }
}
