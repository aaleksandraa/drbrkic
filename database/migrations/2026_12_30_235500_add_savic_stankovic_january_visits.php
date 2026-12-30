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
            ['Dr Milovan Savić', 'Neurolog', '2027-01-05 00:00:00', '11:00', 130],
            ['Dr Stanković', 'Gastroenterolog', '2027-01-05 00:00:00', '15:00', 131],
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
            ->where('visit_date', 'like', '2027-01-05%')
            ->where('start_time', '11:00')
            ->where('doctor_name', 'Dr Milovan Savić')
            ->delete();

        DB::table('specialist_visits')
            ->where('visit_date', 'like', '2027-01-05%')
            ->where('start_time', '15:00')
            ->where('doctor_name', 'Dr Stanković')
            ->delete();
    }
};