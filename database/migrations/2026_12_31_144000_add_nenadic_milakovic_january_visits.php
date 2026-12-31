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
            ['Dr Biljana Nenadić', 'Ginekolog', '2027-01-04 00:00:00', '09:00', 132],
            ['Dr Perica Milaković', 'Neurohirurg', '2027-01-08 00:00:00', '14:00', 133],
        ];

        foreach ($rows as [$doctor, $specialty, $date, $start, $sort]) {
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
                'note' => null,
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
            ->where('doctor_name', 'Dr Biljana Nenadić')
            ->where('start_time', '09:00')
            ->where('visit_date', 'like', '2027-01-04%')
            ->delete();

        DB::table('specialist_visits')
            ->where('doctor_name', 'Dr Perica Milaković')
            ->where('start_time', '14:00')
            ->where('visit_date', 'like', '2027-01-08%')
            ->delete();
    }
};