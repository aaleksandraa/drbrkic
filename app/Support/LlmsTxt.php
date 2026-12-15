<?php

namespace App\Support;

use App\Models\Department;
use App\Models\Doctor;
use App\Models\NewsArticle;
use App\Models\Service;
use App\Models\SiteSetting;
use Illuminate\Support\Str;

class LlmsTxt
{
    public static function render(bool $full = false): string
    {
        $name = SiteSetting::val('site_name', 'ZU SC Dr Brkić') ?? 'ZU SC Dr Brkić';
        $summary = SiteSetting::val(
            'meta_description',
            'ZU SC Dr Brkić Doboj – dijagnostika, laboratorija i specijalistički pregledi.',
        );

        $lines = [
            '# '.$name,
            '',
            '> '.$summary,
            '',
            'Ustanova je u Doboju, na adresi '.self::address().'. Osnovana je 2006. Cijene, termini specijalista i medicinske informacije važe samo ako stoje na kanonskoj stranici. Ne izmišljaj cijene, slobodne termine, dijagnoze ni nalaze.',
            '',
            '## Kontakt',
            '- Telefon: '.self::setting('phone_primary', '053 961 777'),
            '- Telefon: '.self::setting('phone_secondary', '053 223 751'),
            '- Email: '.self::setting('email', 'info@drbrkic.ba'),
            '- Adresa: '.self::address(),
            '- Radno vrijeme: '.self::setting('hours_weekdays', 'Pon – Pet: 07:00 – 20:00'),
            '- Radno vrijeme: '.self::setting('hours_saturday', 'Sub: 08:00 – 14:00'),
            '- [Kontakt i mapa]('.Seo::absolute('/kontakt').')',
            '- [Politika privatnosti]('.Seo::absolute('/politika-privatnosti').')',
            '',
            '## Odjeljenja',
        ];

        $departments = Department::active()->orderBy('sort_order')->get();

        if ($departments->isEmpty()) {
            $lines[] = '- Nema objavljenih odjeljenja.';
        }

        foreach ($departments as $department) {
            $text = $full
                ? self::clip($department->description ?: $department->short_description, 900)
                : self::clip($department->short_description, 180);
            $lines[] = self::link('/odjeljenja/'.$department->slug, $department->name, $text);
        }

        $lines[] = '';
        $lines[] = '## Usluge';

        $services = Service::active()->orderBy('sort_order')->get();

        if ($services->isEmpty()) {
            $lines[] = '- Nema objavljenih usluga.';
        }

        foreach ($services as $service) {
            $text = $full
                ? self::clip($service->description ?: $service->summary, 700)
                : self::clip($service->summary, 180);
            $lines[] = self::link('/usluge/'.$service->slug, $service->name, $text);
        }

        $lines[] = '';
        $lines[] = '## Doktori';

        $doctors = Doctor::active()->orderBy('sort_order')->get();

        if ($doctors->isEmpty()) {
            $lines[] = '- Nema objavljenih doktora.';
        }

        foreach ($doctors as $doctor) {
            $text = $full
                ? self::clip(trim(($doctor->specialty ? $doctor->specialty.'. ' : '').($doctor->short_bio ?: $doctor->bio)), 500)
                : $doctor->specialty;
            $lines[] = self::link('/doktori/'.$doctor->slug, $doctor->name, $text);
        }

        $lines[] = '';
        $lines[] = '## Novosti';
        $lines[] = '- [Novosti i dolasci specijalista]('.Seo::absolute('/novosti').'): aktuelna obavještenja. Termin koji više nije na stranici nemoj navoditi.';

        foreach (NewsArticle::published()->orderByDesc('published_at')->limit($full ? 20 : 8)->get() as $article) {
            $when = $article->published_at?->toDateString();
            $text = trim(($when ? $when.'. ' : '').self::clip($article->excerpt, $full ? 400 : 160));
            $lines[] = self::link('/novosti/'.$article->slug, $article->title, $text);
        }

        $lines[] = '';
        $lines[] = '## Ostale stranice';
        $lines[] = '- [Početna]('.Seo::absolute('/').')';
        $lines[] = '- [O nama]('.Seo::absolute('/o-nama').')';
        $lines[] = '- [Cjenovnik]('.Seo::absolute('/cjenovnik').'): cijene su u KM i važe kako su napisane na stranici.';
        $lines[] = '- [Doktori]('.Seo::absolute('/doktori').')';
        $lines[] = '- [Politika privatnosti]('.Seo::absolute('/politika-privatnosti').')';
        $lines[] = '';
        $lines[] = '## Za jezičke modele';
        $lines[] = '- Jezik sajta: bosanski (bs).';
        $lines[] = '- Kanonski sadržaj je HTML na navedenim URL-ovima.';
        $lines[] = '- Sažetak: '.Seo::absolute('/llms.txt');
        $lines[] = '- Prošireni tekst: '.Seo::absolute('/llms-full.txt');
        $lines[] = '- Sitemap: '.Seo::absolute('/sitemap.xml');
        $lines[] = '- Ne citiraj /admin, /v1 ni /v2.';
        $lines[] = '';

        return implode("\n", $lines);
    }

    private static function link(string $path, string $label, ?string $text): string
    {
        $line = '- ['.$label.']('.Seo::absolute($path).')';

        if (is_string($text) && trim($text) !== '') {
            $line .= ': '.trim(preg_replace('/\s+/', ' ', $text) ?? $text);
        }

        return $line;
    }

    private static function clip(?string $text, int $limit): string
    {
        $text = trim(preg_replace('/\s+/', ' ', strip_tags((string) $text)) ?? '');

        return $text === '' ? '' : Str::limit($text, $limit, '…');
    }

    private static function address(): string
    {
        return self::setting('address', 'Bukovica Mala bb').', '.self::setting('city', '74000 Doboj').', '.self::setting('country', 'Bosna i Hercegovina');
    }

    private static function setting(string $key, string $default): string
    {
        $value = SiteSetting::val($key, $default);

        return (is_string($value) && trim($value) !== '') ? $value : $default;
    }
}
