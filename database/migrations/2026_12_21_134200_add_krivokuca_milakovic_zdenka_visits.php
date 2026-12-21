<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        $now = now();
        $specialist = DB::table('departments')->where('slug', 'specijalisticki-pregledi')->value('id');

        $rows = [
            ['Dr Svetozar Krivokuća', 'Kardiolog', '2026-12-24 00:00:00', '14:00', null, 117],
            ['Dr Perica Milaković', 'Neurohirurg', '2026-12-25 00:00:00', '10:00', null, 118],
            ['Prof. Zdenka Krivokuća', 'Kolor dopler krvnih sudova glave i vrata (TCCD)', '2026-12-30 00:00:00', '09:00', null, 119],
        ];

        foreach ($rows as [$doctor, $specialty, $date, $start, $note, $sort]) {
            $day = substr($date, 0, 10);
            $exists = DB::table('specialist_visits')
                ->where('doctor_name', $doctor)
                ->where('visit_date', 'like', $day.'%')
                ->where('start_time', $start)
                ->exists();

            if ($exists) {
                continue;
            }

            DB::table('specialist_visits')->insert([
                'doctor_name' => $doctor,
                'specialty' => $specialty,
                'visit_date' => $date,
                'start_time' => $start,
                'end_time' => null,
                'note' => $note,
                'department_id' => $specialist,
                'sort_order' => $sort,
                'is_active' => 1,
                'show_on_home' => 1,
                'created_at' => $now,
                'updated_at' => $now,
            ]);
        }
    }

    public function down(): void
    {
        DB::table('specialist_visits')
            ->where('doctor_name', 'Dr Svetozar Krivokuća')
            ->where('start_time', '14:00')
            ->where('visit_date', 'like', '2026-12-24%')
            ->delete();

        DB::table('specialist_visits')
            ->where('doctor_name', 'Dr Perica Milaković')
            ->where('start_time', '10:00')
            ->where('visit_date', 'like', '2026-12-25%')
            ->delete();

        DB::table('specialist_visits')
            ->where('doctor_name', 'Prof. Zdenka Krivokuća')
            ->where('visit_date', 'like', '2026-12-30%')
            ->delete();
    }
};