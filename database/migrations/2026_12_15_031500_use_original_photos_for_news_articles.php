<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /** @var array<string, array{0: string, 1: string}> slug => [placeholder crop, original photo] */
    private array $photos = [
        'limfna-drenaza-gordana-kolb' => ['mreza', '/images/blog/limfna-drenaza-gordana-kolb-800x600.jpg'],
        'ekspertni-4d-ultrazvuk' => ['mreza', '/images/blog/ekspertni-4d-ultrazvuk-800x600.jpg'],
        'dolazak-dr-zlatan-markovic-ginekolog' => ['fasada', '/images/blog/ginekolog-dr-zlatan-markovic-800x600.jpg'],
        'nova-usluga-dexa-denzitometrija' => ['detalj', '/images/blog/dexa-snimanje-800x600.jpg'],
    ];

    public function up(): void
    {
        foreach ($this->photos as $slug => [$placeholder, $photo]) {
            DB::table('news_articles')
                ->where('slug', $slug)
                ->where(fn ($q) => $q->whereNull('image_path')->orWhere('image_path', $placeholder))
                ->update(['image_path' => $photo]);
        }
    }

    public function down(): void
    {
        foreach ($this->photos as $slug => [$placeholder, $photo]) {
            DB::table('news_articles')
                ->where('slug', $slug)
                ->where('image_path', $photo)
                ->update(['image_path' => $placeholder]);
        }
    }
};
