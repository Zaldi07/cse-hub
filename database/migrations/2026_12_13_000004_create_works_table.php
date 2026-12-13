<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('works', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('category_id')->nullable()->constrained()->nullOnDelete();
            $table->string('title');
            $table->string('slug')->unique();
            $table->string('type')->default('aplikasi_web')->index();
            $table->boolean('is_thesis')->default(false)->index();
            $table->string('summary', 280)->nullable();
            $table->text('description');
            $table->string('thumbnail_path')->nullable();
            $table->string('media_file_path')->nullable();
            $table->string('demo_url')->nullable();
            $table->string('repo_url')->nullable();
            $table->string('primary_language')->nullable();
            $table->unsignedInteger('github_stars')->default(0);
            $table->timestamp('github_synced_at')->nullable();
            $table->string('status')->default('approved')->index();
            $table->text('curation_note')->nullable();
            $table->foreignId('curated_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('curated_at')->nullable();
            $table->unsignedInteger('downloads_count')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('works');
    }
};
