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
            ['Dr Snježana Đurić', 'Dermatolog', '2026-12-29 00:00:00', '15:00', null, 119],
            ['Dr Milovan Savić', 'Neuropsihijatar', '2026-12-30 00:00:00', '11:00', null, 120],
            ['Dr Svetozar Krivokuća', 'Kardiolog', '2027-01-08 00:00:00', '13:00', null, 121],
            ['Prof. dr Almasa Kapidžić', 'Neuropsihijatar', '2027-01-30 00:00:00', '09:00', 'EEG i pregled', 122],
            ['Dr Mirjana Radojčić', 'Internista/reumatolog', '2027-01-30 00:00:00', '09:00', null, 123],
            ['Dr Nenad Laketić', 'Nuklearna medicina', '2027-01-30 00:00:00', '09:00', null, 124],
            ['Dr Larisa Vasiljević', 'Kardiolog', '2027-01-31 00:00:00', '09:00', null, 125],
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
        $targets = [
            ['Dr Snježana Đurić', '2026-12-29', '15:00'],
            ['Dr Milovan Savić', '2026-12-30', '11:00'],
            ['Dr Svetozar Krivokuća', '2027-01-08', '13:00'],
            ['Prof. dr Almasa Kapidžić', '2027-01-30', '09:00'],
            ['Dr Mirjana Radojčić', '2027-01-30', '09:00'],
            ['Dr Nenad Laketić', '2027-01-30', '09:00'],
            ['Dr Larisa Vasiljević', '2027-01-31', '09:00'],
        ];

        foreach ($targets as [$doctor, $day, $start]) {
            DB::table('specialist_visits')
                ->where('doctor_name', $doctor)
                ->where('visit_date', 'like', $day.'%')
                ->where('start_time', $start)
                ->delete();
        }
    }
};