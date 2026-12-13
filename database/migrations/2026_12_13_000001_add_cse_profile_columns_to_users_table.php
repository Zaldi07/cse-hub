<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table): void {
            $table->string('username')->nullable()->unique()->after('name');
            $table->string('role')->default('umum')->index()->after('username');
            $table->string('nim')->nullable()->unique()->after('role');
            $table->string('nip')->nullable()->unique()->after('nim');
            $table->unsignedSmallInteger('angkatan')->nullable()->after('nip');
            $table->string('headline')->nullable()->after('angkatan');
            $table->text('bio')->nullable()->after('headline');
            $table->string('avatar')->nullable()->after('bio');
            $table->string('location')->nullable()->after('avatar');
            $table->string('github_url')->nullable()->after('location');
            $table->string('linkedin_url')->nullable()->after('github_url');
            $table->string('website_url')->nullable()->after('linkedin_url');
            $table->boolean('is_verified')->default(false)->after('website_url');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table): void {
            $table->dropColumn([
                'username',
                'role',
                'nim',
                'nip',
                'angkatan',
                'headline',
                'bio',
                'avatar',
                'location',
                'github_url',
                'linkedin_url',
                'website_url',
                'is_verified',
            ]);
        });
    }
};
