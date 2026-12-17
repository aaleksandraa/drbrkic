<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        $dates = [
            'Dr Cvijanović' => '2026-12-18 00:00:00',
            'Prof. dr Almasa Kapidžić' => '2026-12-26 00:00:00',
            'Dr Mirjana Radojčić' => '2026-12-26 00:00:00',
            'Dr Nenad Laketić' => '2026-12-26 00:00:00',
            'Dr Larisa Vasiljević' => '2026-12-27 00:00:00',
        ];

        foreach ($dates as $doctor => $date) {
            DB::table('specialist_visits')
                ->where('doctor_name', $doctor)
                ->whereBetween('visit_date', ['2026-12-01', '2026-12-31'])
                ->update([
                    'visit_date' => $date,
                    'updated_at' => now(),
                ]);
        }
    }

    public function down(): void
    {
        // Format datuma je namjerno usklađen sa ostalim dolascima.
    }
};
