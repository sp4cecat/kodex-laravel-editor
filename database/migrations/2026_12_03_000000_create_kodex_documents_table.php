<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Storage for the Kodex Documents tool in Laravel Nova: free-standing pieces
 * of content (terms, about pages, snippets) written in the editor.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('kodex_documents', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('slug')->unique();
            $table->longText('body')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('kodex_documents');
    }
};
