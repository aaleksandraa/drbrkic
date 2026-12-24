<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        DB::table('site_settings')
            ->where('key', 'hours_weekdays')
            ->update([
                'value' => 'Pon – Pet: 08:00 – 16:00',
                'updated_at' => now(),
            ]);

        DB::table('services')
            ->where('slug', 'pregled-fizijatra')
            ->update([
                'price' => '50,00 KM',
                'updated_at' => now(),
            ]);

        Cache::forget('site_settings.map');
    }

    public function down(): void
    {
        DB::table('site_settings')
            ->where('key', 'hours_weekdays')
            ->update([
                'value' => 'Pon – Pet: 07:00 – 20:00',
                'updated_at' => now(),
            ]);

        DB::table('services')
            ->where('slug', 'pregled-fizijatra')
            ->update([
                'price' => '60,00 KM',
                'updated_at' => now(),
            ]);

        Cache::forget('site_settings.map');
    }
};