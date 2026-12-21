<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        DB::table('specialist_visits')
            ->where('doctor_name', 'Prof. Zdenka Krivokuća')
            ->where('specialty', 'TCCD')
            ->update([
                'specialty' => 'Kolor dopler krvnih sudova glave i vrata (TCCD)',
                'updated_at' => now(),
            ]);
    }

    public function down(): void
    {
        DB::table('specialist_visits')
            ->where('doctor_name', 'Prof. Zdenka Krivokuća')
            ->where('specialty', 'Kolor dopler krvnih sudova glave i vrata (TCCD)')
            ->update([
                'specialty' => 'TCCD',
                'updated_at' => now(),
            ]);
    }
};