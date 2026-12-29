<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        $now = now();
        $specialist = DB::table('departments')->where('slug', 'specijalisticki-pregledi')->value('id');
        $fizijatrija = DB::table('departments')->where('slug', 'fizijatrija')->value('id');

        $rows = [
            ['Dr Mitrović', 'Pulmolog', '2027-01-05 00:00:00', '09:00', $specialist, 126],
            ['Dr Sanja Stankić', 'Fizijatar', '2027-01-12 00:00:00', '14:30', $fizijatrija, 127],
        ];

        foreach ($rows as [$doctor, $specialty, $date, $start, $departmentId, $sort]) {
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
                'department_id' => $departmentId,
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
            ->where('doctor_name', 'Dr Mitrović')
            ->where('start_time', '09:00')
            ->where('visit_date', 'like', '2027-01-05%')
            ->delete();

        DB::table('specialist_visits')
            ->where('doctor_name', 'Dr Sanja Stankić')
            ->where('start_time', '14:30')
            ->where('visit_date', 'like', '2027-01-12%')
            ->delete();
    }
};