<?php

use App\Models\Department;
use App\Models\Doctor;
use App\Models\Service;
use Illuminate\Database\Migrations\Migration;

return new class extends Migration
{
    public function up(): void
    {
        $family = Department::query()->where('slug', 'porodicna-medicina')->first();
        $radiology = Department::query()->where('slug', 'radiologija')->first();

        if (! $family || ! $radiology) {
            return;
        }

        $garic = Doctor::query()->where('slug', 'zeljko-garic')->first();

        if ($garic) {
            $garic->update([
                'department_id' => $family->id,
                'title' => 'Specijalista porodične medicine',
                'specialty' => 'Porodična medicina',
                'short_bio' => 'Dr Željko Garić - Specijalista porodične medicine',
                'education' => "Spec. porodične medicine – doktor medicine\nUniverzitet u Banjoj Luci – Medicinski fakultet",
                'specializations' => 'Specijalizacija iz oblasti porodične medicine sa fokusom na primarnu zdravstvenu zaštitu.',
                'bio' => "Specijalista porodične medicine sa dugogodišnjim iskustvom u primarnoj zdravstvenoj zaštiti.\n\nFokus rada je na prevenciji, pregledima i kontinuiranom praćenju zdravlja pacijenata i cijele porodice.",
                'seo_title' => 'Dr Željko Garić - Specijalista porodične medicine | ZU SC Dr Brkić Doboj',
                'seo_description' => 'Dr Željko Garić - Specijalista porodične medicine',
                'sort_order' => 4,
            ]);

            $checkup = Service::query()->where('slug', 'sistematski-pregledi')->value('id');
            if ($checkup) {
                $garic->services()->sync([$checkup]);
            }
        }

        Doctor::query()->where('slug', 'radenka-markovic')->update(['sort_order' => 3]);

        $radojcic = Doctor::updateOrCreate(
            ['slug' => 'nebojsa-radojcic'],
            [
                'department_id' => $radiology->id,
                'name' => 'Dr Nebojša Radojčić',
                'title' => 'Specijalista radiologije',
                'specialty' => 'Radiologija',
                'experience' => 'od 2012. godine',
                'short_bio' => 'Dr Nebojša Radojčić - Specijalista radiologije',
                'education' => "Medicinski fakultet, Univerzitet u Banjoj Luci, 2006.\nSpecijalizacija iz radiologije, UKC Republike Srpske Banja Luka i Klinički centar Niš, 2008–2012.\nSpecijalistički ispit iz radiologije, juni 2012.",
                'specializations' => 'Ultrazvučna dijagnostika, Color Doppler krvnih sudova, radiološka dijagnostika, CT dijagnostika, magnetna rezonanca (MR/NMR) i analiza radioloških nalaza.',
                'bio' => "Dr Nebojša Radojčić, specijalista radiologije, ljekar je sa dugogodišnjim iskustvom u oblasti savremene radiološke i slikovne dijagnostike.\n\nMedicinski fakultet završio je u Banjoj Luci 2006. godine, nakon čega je specijalizaciju iz radiologije obavljao u periodu od 2008. do 2012. godine u Univerzitetskom kliničkom centru Republike Srpske u Banjoj Luci i Kliničkom centru Niš. Specijalistički ispit iz radiologije položio je u junu 2012. godine.\n\nOd 2012. godine profesionalno je angažovan kao radiolog u JZU Bolnica „Sveti apostol Luka“ Doboj, gdje stiče bogato iskustvo u različitim oblastima radiološke dijagnostike.\n\nU svom svakodnevnom radu bavi se rendgenskom dijagnostikom, ultrazvučnim pregledima, Color Doppler dijagnostikom krvnih sudova, CT dijagnostikom i dijagnostikom magnetnom rezonancom (MR/NMR).\n\nPosebno iskustvo posjeduje u interpretaciji nalaza magnetne rezonance, a tokom dosadašnjeg profesionalnog rada bio je angažovan i kao konsultant Univerzitetskog kliničkog centra Istočno Sarajevo u oblasti MR dijagnostike.\n\nDr Radojčić u našoj klinici obavlja specijalističke radiološke preglede i dijagnostičke procedure, uz individualan pristup pacijentu i detaljnu analizu nalaza.\n\nZa informacije o terminima dolaska dr Nebojše Radojčića i zakazivanje pregleda možete kontaktirati našu kliniku.",
                'photo_path' => null,
                'sort_order' => 2,
                'is_active' => 1,
                'show_on_home' => 1,
                'seo_title' => 'Dr Nebojša Radojčić - Specijalista radiologije | ZU SC Dr Brkić Doboj',
                'seo_description' => 'Dr Nebojša Radojčić - Specijalista radiologije',
            ],
        );

        $serviceIds = Service::query()
            ->whereIn('slug', ['magnetna-rezonanca', 'ct-dijagnostika', 'rtg-i-mamografija', 'ultrazvuk'])
            ->pluck('id');

        if ($serviceIds->isNotEmpty()) {
            $radojcic->services()->sync($serviceIds);
        }
    }

    public function down(): void
    {
        $physiatry = Department::query()->where('slug', 'fizijatrija')->first();
        $garic = Doctor::query()->where('slug', 'zeljko-garic')->first();

        if ($physiatry && $garic) {
            $garic->update([
                'department_id' => $physiatry->id,
                'title' => 'Specijalista fizikalne medicine',
                'specialty' => 'Fizijatrija',
                'short_bio' => 'Dr Željko Garić - Specijalista fizikalne medicine',
                'education' => "Spec. fizikalne medicine i rehabilitacije – doktor medicine\nUniverzitet u Banjoj Luci – Medicinski fakultet",
                'specializations' => 'Specijalizacija iz fizikalne medicine sa fokusom na rehabilitaciju i tretman bolnih stanja.',
                'bio' => "Specijalista sa dugogodišnjim iskustvom u dijagnostici i liječenju bolesti lokomotornog sistema.\n\nPrimjenjuje savremene metode fizikalne terapije i rehabilitacije za funkcionalni oporavak pacijenata.",
                'seo_title' => 'Dr Željko Garić - Specijalista fizikalne medicine | ZU SC Dr Brkić Doboj',
                'seo_description' => 'Dr Željko Garić - Specijalista fizikalne medicine',
                'sort_order' => 3,
            ]);

            $serviceIds = Service::query()
                ->whereIn('slug', ['fizikalna-terapija', 'dexa', 'pregled-fizijatra', 'laseroterapija', 'shockwave-terapija'])
                ->pluck('id');

            if ($serviceIds->isNotEmpty()) {
                $garic->services()->sync($serviceIds);
            }
        }

        Doctor::query()->where('slug', 'radenka-markovic')->update(['sort_order' => 2]);
        Doctor::query()->where('slug', 'nebojsa-radojcic')->delete();
    }
};
