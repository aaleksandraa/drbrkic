<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        $now = now();

        DB::table('specialist_visits')
            ->where('note', 'like', '%termini popunjeni%')
            ->update([
                'note' => null,
                'show_on_home' => 1,
                'updated_at' => $now,
            ]);

        DB::table('specialist_visits')
            ->where('doctor_name', 'Prof. dr Almasa Kapidžić')
            ->whereBetween('visit_date', ['2026-12-01', '2026-12-31'])
            ->update([
                'visit_date' => '2026-12-26',
                'specialty' => 'Neuropsihijatar',
                'note' => 'EEG i pregled',
                'show_on_home' => 1,
                'updated_at' => $now,
            ]);

        DB::table('specialist_visits')
            ->where('doctor_name', 'Dr Mirjana Radojčić')
            ->whereBetween('visit_date', ['2026-12-01', '2026-12-31'])
            ->update([
                'visit_date' => '2026-12-26',
                'specialty' => 'Reumatolog',
                'note' => null,
                'show_on_home' => 1,
                'updated_at' => $now,
            ]);

        DB::table('specialist_visits')
            ->where('doctor_name', 'Dr Nenad Laketić')
            ->whereBetween('visit_date', ['2026-12-01', '2026-12-31'])
            ->update([
                'visit_date' => '2026-12-26',
                'specialty' => 'Nuklearna medicina',
                'note' => null,
                'show_on_home' => 1,
                'updated_at' => $now,
            ]);

        DB::table('specialist_visits')
            ->where('doctor_name', 'Dr Larisa Vasiljević')
            ->whereBetween('visit_date', ['2026-12-01', '2026-12-31'])
            ->update([
                'specialty' => 'Kardiolog',
                'visit_date' => '2026-12-27',
                'note' => null,
                'show_on_home' => 1,
                'updated_at' => $now,
            ]);

        $exists = DB::table('specialist_visits')
            ->where('doctor_name', 'Dr Cvijanović')
            ->where('visit_date', '2026-12-18')
            ->exists();

        if (! $exists) {
            $departmentId = DB::table('departments')->where('slug', 'specijalisticki-pregledi')->value('id');

            DB::table('specialist_visits')->insert([
                'doctor_name' => 'Dr Cvijanović',
                'specialty' => 'Urolog',
                'visit_date' => '2026-12-18',
                'start_time' => '14:00',
                'end_time' => null,
                'note' => null,
                'department_id' => $departmentId,
                'sort_order' => 107,
                'is_active' => 1,
                'show_on_home' => 1,
                'created_at' => $now,
                'updated_at' => $now,
            ]);
        }
    }

    public function down(): void
    {
        // Ispravke dolazaka su namjerne.
    }
};
