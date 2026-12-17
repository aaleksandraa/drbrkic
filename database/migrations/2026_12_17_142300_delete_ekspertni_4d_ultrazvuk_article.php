<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        DB::table('news_articles')->where('slug', 'ekspertni-4d-ultrazvuk')->delete();
    }

    public function down(): void
    {
        // Objava je uklonjena namjerno.
    }
};
