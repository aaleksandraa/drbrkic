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

        $rows = [
            ['Dr Mitrović', 'Pulmolog', '2026-12-16', '14:30'],
            ['Dr Milovan Savić', 'Neuropsihijatar', '2026-12-16', null],
            ['Dr Pero Nakić', 'Hirurg', '2026-12-17', '11:00'],
            ['Dr Sanja Stankić', 'Fizijatar', '2026-12-17', '14:30', null, $fizijatrija],
            ['Dr Sanja Stankić', 'Fizijatar', '2026-12-21', '08:30', null, $fizijatrija],
            ['Dr Sanja Stankić', 'Fizijatar', '2026-12-24', '08:30', null, $fizijatrija],
            ['Dr Pero Nakić', 'Hirurg', '2026-12-24', '15:00'],
            ['Dr Sanja Stankić', 'Fizijatar', '2026-12-28', '14:30', null, $fizijatrija],
            ['Dr Stanković', 'Gastroenterolog', '2026-12-17', '15:00'],
            ['Dr Perica Milaković', 'Neurohirurg', '2026-12-17', '15:00'],
            ['Dr Gostić', 'Vaskularni hirurg', '2026-12-18', '09:00'],
            ['Dr Gostić', 'Vaskularni hirurg', '2026-12-28', '15:00'],
            ['Dr Cvijanović', 'Urolog', '2026-12-18', '14:00'],
            ['Dr Svetozar Krivokuća', 'Kardiolog', '2026-12-18', null],
            ['Dr Svetozar Krivokuća', 'Kardiolog', '2026-12-24', '14:00'],
            ['Dr Jovica Mišić', 'Hirurg', '2026-12-21', '09:00'],
            ['Dr Perica Milaković', 'Neurohirurg', '2026-12-25', '10:00'],
            ['Dr Papić', 'Ortoped', '2026-12-25', '08:30'],
            ['Prof. dr Almasa Kapidžić', 'Neuropsihijatar', '2026-12-26', null, 'EEG i pregled'],
            ['Dr Mirjana Radojčić', 'Reumatolog', '2026-12-26', null],
            ['Dr Nenad Laketić', 'Nuklearna medicina', '2026-12-26', null],
            ['Dr Larisa Vasiljević', 'Kardiolog', '2026-12-27', null],
            ['Prof. Zdenka Krivokuća', 'Kolor dopler krvnih sudova glave i vrata (TCCD)', '2026-12-30', '09:00'],
            ['Dr Snježana Đurić', 'Dermatolog', '2026-12-29', '15:00'],
            ['Dr Milovan Savić', 'Neuropsihijatar', '2026-12-30', '11:00'],
            ['Dr Svetozar Krivokuća', 'Kardiolog', '2027-01-08', '13:00'],
            ['Prof. dr Almasa Kapidžić', 'Neuropsihijatar', '2027-01-30', '09:00', 'EEG i pregled'],
            ['Dr Mirjana Radojčić', 'Internista/reumatolog', '2027-01-30', '09:00'],
            ['Dr Nenad Laketić', 'Nuklearna medicina', '2027-01-30', '09:00'],
            ['Dr Larisa Vasiljević', 'Kardiolog', '2027-01-31', '09:00'],
            ['Dr Mitrović', 'Pulmolog', '2027-01-05', '09:00'],
            ['Dr Sanja Stankić', 'Fizijatar', '2027-01-12', '14:30', null, $fizijatrija],
            ['Dr Papić', 'Ortoped', '2027-01-08', '08:30'],
            ['Dr Snježana Đurić', 'Dermatolog', '2027-01-05', '15:00'],
            ['Dr Milovan Savić', 'Neurolog', '2027-01-05', '11:00'],
            ['Dr Stanković', 'Gastroenterolog', '2027-01-05', '15:00'],
            ['Dr Biljana Nenadić', 'Ginekolog', '2027-01-04', '09:00'],
            ['Dr Perica Milaković', 'Neurohirurg', '2027-01-08', '14:00'],
        ];

        foreach ($rows as $i => $row) {
            [$doctor, $specialty, $date, $start] = $row;

            $existing = SpecialistVisit::query()
                ->where('doctor_name', $doctor)
                ->whereDate('visit_date', $date)
                ->orderBy('id')
                ->first();

            $payload = [
                'doctor_name' => $doctor,
                'specialty' => $specialty,
                'visit_date' => $date,
                'start_time' => $start,
                'end_time' => null,
                'note' => $row[4] ?? null,
                'department_id' => $row[5] ?? $specialist,
                'sort_order' => 100 + $i,
                'is_active' => 1,
                'show_on_home' => 1,
            ];

            if ($existing) {
                $existing->update($payload);
            } else {
                SpecialistVisit::query()->create($payload);
            }
        }
    }
};
