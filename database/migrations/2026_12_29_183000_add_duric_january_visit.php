<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        $now = now();
        $specialist = DB::table('departments')->where('slug', 'specijalisticki-pregledi')->value('id');

        $doctor = 'Dr Snježana Đurić';
        $date = '2027-01-05 00:00:00';
        $start = '15:00';

        $exists = DB::table('specialist_visits')
            ->where('doctor_name', $doctor)
            ->where('visit_date', 'like', '2027-01-05%')
            ->where('start_time', $start)
            ->exists();

        if ($exists) {
            return;
        }

        DB::table('specialist_visits')->insert([
            'doctor_name' => $doctor,
            'specialty' => 'Dermatolog',
            'visit_date' => $date,
            'start_time' => $start,
            'end_time' => null,
            'note' => null,
            'department_id' => $specialist,
            'sort_order' => 129,
            'is_active' => 1,
            'show_on_home' => 1,
            'created_at' => $now,
            'updated_at' => $now,
        ]);
    }

    public function down(): void
    {
        DB::table('specialist_visits')
            ->where('doctor_name', 'Dr Snježana Đurić')
            ->where('start_time', '15:00')
            ->where('visit_date', 'like', '2027-01-05%')
            ->delete();
    }
};