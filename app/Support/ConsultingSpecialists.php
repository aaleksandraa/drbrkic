<?php

namespace App\Support;

use App\Models\SpecialistVisit;

class ConsultingSpecialists
{
    /**
     * @return list<array{name: string, title: string, focus: string|null}>
     */
    public static function roster(): array
    {
        return [
            ['name' => 'Dr Savić', 'title' => 'Specijalista neuropsihijatrije', 'focus' => null],
            ['name' => 'Dr Milan Blagojević', 'title' => 'Specijalista interne medicine', 'focus' => null],
            ['name' => 'Dr Aleksandar Subotić', 'title' => 'Specijalista hirurgije', 'focus' => null],
            ['name' => 'Dr Zlatan Marković', 'title' => 'Specijalista ginekologije', 'focus' => null],
            ['name' => 'Dr Jovica Mišić', 'title' => 'Specijalista hirurgije', 'focus' => null],
            ['name' => 'Dr Pero Nakić', 'title' => 'Specijalista hirurgije', 'focus' => null],
            ['name' => 'Dr Ljiljana Đokić', 'title' => 'Specijalista anesteziologije', 'focus' => null],
            ['name' => 'Dr Sanja Stankić', 'title' => 'Specijalista fizikalne medicine i rehabilitacije', 'focus' => null],
            ['name' => 'Dr Nenad Laketić', 'title' => 'Specijalista nuklearne medicine', 'focus' => 'Štitna žlijezda'],
            ['name' => 'Dr Miloš Stančetić', 'title' => 'Specijalista psihijatrije', 'focus' => null],
            ['name' => 'Spec. Sanja Davidović', 'title' => 'Specijalista medicinske biohemije', 'focus' => null],
            ['name' => 'Dr Larisa Vasiljević', 'title' => 'Specijalista kardiologije', 'focus' => null],
        ];
    }

    /** @return list<string> */
    public static function fields(): array
    {
        return [
            'Neuropsihijatrija',
            'Interna medicina',
            'Hirurgija',
            'Ginekologija',
            'Anesteziologija',
            'Fizijatrija',
            'Nuklearna medicina',
            'Psihijatrija',
            'Medicinska biohemija',
            'Kardiologija',
        ];
    }

    /**
     * @return array{roster: list<array{name: string, title: string, focus: string|null, specialty: string|null, nextVisitDate: string|null, nextVisitLabel: string|null}>, fields: list<string>}|null
     */
    public static function forDepartment(string $slug): ?array
    {
        if ($slug !== 'specijalisticki-pregledi') {
            return null;
        }

        return [
            'roster' => self::mergedRoster(),
            'fields' => self::fields(),
        ];
    }

    /**
     * @return list<array{name: string, title: string, focus: string|null, specialty: string|null, nextVisitDate: string|null, nextVisitLabel: string|null}>
     */
    private static function mergedRoster(): array
    {
        /** @var array<string, array{name: string, title: string, focus: string|null, specialty: string|null, nextVisitDate: string|null, nextVisitLabel: string|null}> $merged */
        $merged = [];

        $visits = SpecialistVisit::upcoming()
            ->orderBy('visit_date')
            ->orderBy('start_time')
            ->get();

        foreach ($visits as $visit) {
            $name = $visit->doctor_name;
            if (! is_string($name) || trim($name) === '') {
                continue;
            }

            if (isset($merged[$name])) {
                continue;
            }

            $merged[$name] = [
                'name' => $name,
                'title' => self::titleForVisit($visit),
                'focus' => $visit->note,
                'specialty' => $visit->specialty,
                'nextVisitDate' => $visit->visit_date->toDateString(),
                'nextVisitLabel' => $visit->visit_date->format('d.m.'),
            ];
        }

        $visitNames = array_keys($merged);

        foreach (self::roster() as $entry) {
            if (self::rosterEntryCoveredByVisits($entry['name'], $visitNames)) {
                continue;
            }

            if (isset($merged[$entry['name']])) {
                continue;
            }

            $merged[$entry['name']] = [
                'name' => $entry['name'],
                'title' => $entry['title'],
                'focus' => $entry['focus'],
                'specialty' => null,
                'nextVisitDate' => null,
                'nextVisitLabel' => null,
            ];
        }

        return collect($merged)
            ->values()
            ->sortBy(fn (array $row) => [
                $row['nextVisitDate'] === null ? 1 : 0,
                $row['nextVisitDate'] ?? '9999-99-99',
                mb_strtolower($row['name']),
            ])
            ->values()
            ->all();
    }

    private static function titleForVisit(SpecialistVisit $visit): string
    {
        $specialty = trim((string) ($visit->specialty ?? ''));

        return $specialty !== '' ? $specialty : 'Specijalista';
    }

    /** @param  list<string>  $visitDoctorNames */
    private static function rosterEntryCoveredByVisits(string $staticName, array $visitDoctorNames): bool
    {
        $staticSurname = self::surnameKey($staticName);

        foreach ($visitDoctorNames as $visitName) {
            if (self::surnameKey($visitName) === $staticSurname) {
                return true;
            }
        }

        return false;
    }

    private static function surnameKey(string $name): string
    {
        $parts = preg_split('/\s+/u', trim($name)) ?: [];
        $last = $parts ? (string) end($parts) : $name;

        return mb_strtolower($last);
    }
}