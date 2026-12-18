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
            ['Dr Sanja Stankić', 'Fizijatar', '2026-12-21 00:00:00', '08:30', $fizijatrija, 114],
            ['Dr Sanja Stankić', 'Fizijatar', '2026-12-24 00:00:00', '08:30', $fizijatrija, 115],
            ['Dr Gostić', 'Vaskularni hirurg', '2026-12-28 00:00:00', '15:00', $specialist, 116],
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
            ->where('doctor_name', 'Dr Sanja Stankić')
            ->where('start_time', '08:30')
            ->where(function ($query) {
                $query->where('visit_date', 'like', '2026-12-21%')
                    ->orWhere('visit_date', 'like', '2026-12-24%');
            })
            ->delete();

        DB::table('specialist_visits')
            ->where('doctor_name', 'Dr Gostić')
            ->where('start_time', '15:00')
            ->where('visit_date', 'like', '2026-12-28%')
            ->delete();
    }
};
