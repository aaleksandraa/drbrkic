<?php

namespace Database\Seeders;

use App\Models\Department;
use App\Models\SpecialistVisit;
use Illuminate\Database\Seeder;

class SpecialistVisitsDecember2026Seeder extends Seeder
{
    public function run(): void
    {
        $specialist = Department::query()->where('slug', 'specijalisticki-pregledi')->value('id');
        $fizijatrija = Department::query()->where('slug', 'fizijatrija')->value('id');

        $full = 'Svi termini popunjeni';

        $rows = [
            ['Dr Mitrović', 'Pulmolog', '2026-12-16', '14:30'],
            ['Dr Milovan Savić', 'Neuropsihijatar', '2026-12-16', null],
            ['Dr Pero Nakić', 'Hirurg', '2026-12-17', '11:00'],
            ['Dr Sanja Stankić', 'Fizijatar', '2026-12-17', '14:30', null, $fizijatrija],
            ['Dr Stanković', 'Gastroenterolog', '2026-12-17', '15:00'],
            ['Dr Perica Milaković', 'Neurohirurg', '2026-12-17', '15:00'],
            ['Dr Gostić', 'Vaskularni hirurg', '2026-12-18', '09:00'],
            ['Dr Svetozar Krivokuća', 'Kardiolog', '2026-12-18', null],
            ['Prof. dr Almasa Kapidžić', 'Neuropsihijatar', '2026-12-19', null, 'EEG i pregled'],
            ['Dr Mirjana Radojčić', 'Reumatolog', '2026-12-20', null, $full],
            ['Dr Nenad Laketić', 'Nuklearna medicina', '2026-12-20', null, $full],
            ['Dr Jovica Mišić', 'Hirurg', '2026-12-21', '09:00'],
            ['Dr Papić', 'Ortoped', '2026-12-25', '08:30'],
            ['Dr Larisa Vasiljević', 'Ginekolog', '2026-12-27', null, $full],
        ];

        foreach ($rows as $i => [$doctor, $specialty, $date, $start]) {
            $note = $rows[$i][4] ?? null;

            SpecialistVisit::updateOrCreate(
                ['doctor_name' => $doctor, 'visit_date' => $date, 'start_time' => $start],
                [
                    'specialty' => $specialty,
                    'end_time' => null,
                    'note' => $note,
                    'department_id' => $rows[$i][5] ?? $specialist,
                    'sort_order' => 100 + $i,
                    'is_active' => 1,
                    'show_on_home' => $note !== $full,
                ],
            );
        }
    }
}
