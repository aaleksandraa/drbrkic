<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        $now = now();
        $specialist = DB::table('departments')->where('slug', 'specijalisticki-pregledi')->value('id');

        $doctor = 'Dr Papić';
        $date = '2027-01-08 00:00:00';
        $start = '08:30';

        $exists = DB::table('specialist_visits')
            ->where('doctor_name', $doctor)
            ->where('visit_date', 'like', '2027-01-08%')
            ->where('start_time', $start)
            ->exists();

        if ($exists) {
            return;
        }

        DB::table('specialist_visits')->insert([
            'doctor_name' => $doctor,
            'specialty' => 'Ortoped',
            'visit_date' => $date,
            'start_time' => $start,
            'end_time' => null,
            'note' => null,
            'department_id' => $specialist,
            'sort_order' => 128,
            'is_active' => 1,
            'show_on_home' => 1,
            'created_at' => $now,
            'updated_at' => $now,
        ]);
    }

    public function down(): void
    {
        DB::table('specialist_visits')
            ->where('doctor_name', 'Dr Papić')
            ->where('start_time', '08:30')
            ->where('visit_date', 'like', '2027-01-08%')
            ->delete();
    }
};