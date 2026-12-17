<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        $now = now();
        $exists = DB::table('site_settings')->where('key', 'gtm_id')->exists();

        if ($exists) {
            DB::table('site_settings')->where('key', 'gtm_id')->update([
                'value' => 'GTM-NG98B442',
                'updated_at' => $now,
            ]);
        } else {
            DB::table('site_settings')->insert([
                'key' => 'gtm_id',
                'value' => 'GTM-NG98B442',
                'type' => 'text',
                'created_at' => $now,
                'updated_at' => $now,
            ]);
        }

        Cache::forget('site_settings.map');
    }

    public function down(): void
    {
        DB::table('site_settings')
            ->where('key', 'gtm_id')
            ->where('value', 'GTM-NG98B442')
            ->update([
                'value' => '',
                'updated_at' => now(),
            ]);

        Cache::forget('site_settings.map');
    }
};
