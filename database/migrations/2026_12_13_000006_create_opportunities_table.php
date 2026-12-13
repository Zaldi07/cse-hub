<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('opportunities', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('created_by')->constrained('users')->cascadeOnDelete();
            $table->string('type')->default('asprak')->index();
            $table->string('title');
            $table->string('slug')->unique();
            $table->string('organization');
            $table->string('course_name')->nullable();
            $table->string('location')->nullable();
            $table->string('highlight')->nullable();
            $table->unsignedSmallInteger('quota')->nullable();
            $table->json('tags')->nullable();
            $table->text('description');
            $table->text('requirements')->nullable();
            $table->string('external_url')->nullable();
            $table->date('deadline')->nullable();
            $table->boolean('is_open')->default(true)->index();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('opportunities');
    }
};
