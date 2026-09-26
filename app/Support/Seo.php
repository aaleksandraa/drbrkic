<?php

namespace App\Support;

use App\Models\SiteSetting;

class Seo
{
    /**
     * Compose the SEO prop passed to Inertia pages.
     *
     * @param  array<int, array<string, mixed>>  $jsonLd
     * @return array<string, mixed>
     */
    public static function make(
        string $title,
        string $description,
        string $path = '/',
        ?string $ogTitle = null,
        ?string $ogDescription = null,
        string $ogType = 'website',
        ?string $ogImage = null,
        array $jsonLd = [],
        string $robots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ): array {
        $suffix = SiteSetting::val('seo_suffix', ' | ZU SC Dr Brkić Doboj');
        $url = rtrim(config('app.url'), '/');

        return [
            'title' => str_contains($title, 'Dr Brkić') ? $title : $title.$suffix,
            'description' => $description,
            'canonical' => $url.($path === '/' ? '/' : '/'.ltrim($path, '/')),
            'ogTitle' => $ogTitle ?? $title,
            'ogDescription' => $ogDescription ?? $description,
            'ogType' => $ogType,
            'ogImage' => $ogImage ?? self::clinicImage(),
            'jsonLd' => array_values($jsonLd),
            'robots' => $robots,
            'siteName' => SiteSetting::val('site_name', 'ZU SC Dr Brkić'),
        ];
    }

    /** Absolute URL of a named architectural crop, or a site-relative image path. */
    public static function clinicImage(?string $crop = 'fasada'): string
    {
        $url = rtrim(config('app.url'), '/');

        if (is_string($crop) && str_starts_with($crop, '/')) {
            return $url.$crop;
        }

        $files = [
            'fasada' => '/images/klinika/zu-dr-brkic-doboj-1600.jpg',
            'ulaz' => '/images/klinika/ulaz-1200.jpg',
            'mreza' => '/images/klinika/mreza-1200.jpg',
            'krilo' => '/images/klinika/krilo-1200.jpg',
            'nebo' => '/images/klinika/nebo-1200.jpg',
            'detalj' => '/images/klinika/detalj-1200.jpg',
            'natpis' => '/images/klinika/natpis-1200.jpg',
        ];

        return $url.($files[$crop] ?? $files['fasada']);
    }

    public static function absolute(string $path = '/'): string
    {
        $base = rtrim((string) config('app.url'), '/');

        if ($path === '/' || $path === '') {
            return $base.'/';
        }

        return $base.'/'.ltrim($path, '/');
    }

    /**
     * Base MedicalClinic organization schema built from real site settings.
     *
     * @return array<string, mixed>
     */
    public static function clinic(): array
    {
        $url = rtrim(config('app.url'), '/');
        $address = SiteSetting::val('address', 'Bukovica Mala bb');
        $city = SiteSetting::val('city', '74000 Doboj');

        return [
            '@context' => 'https://schema.org',
            '@type' => 'MedicalClinic',
            '@id' => $url.'/#clinic',
            'name' => SiteSetting::val('site_name', 'ZU SC Dr Brkić'),
            'description' => SiteSetting::val('meta_description'),
            'url' => $url.'/',
            'logo' => $url.'/images/logo-dr-brkic.png',
            'image' => $url.'/images/klinika/zu-dr-brkic-doboj-1600.jpg',
            'telephone' => SiteSetting::val('phone_primary', '053 961 777'),
            'email' => SiteSetting::val('email', 'info@drbrkic.ba'),
            'inLanguage' => 'bs',
            'currenciesAccepted' => 'BAM',
            'isAcceptingNewPatients' => true,
            'hasMap' => 'https://www.google.com/maps/search/?api=1&query='.rawurlencode('ZU SC Dr Brkić, '.$address.', '.$city),
            'areaServed' => [
                ['@type' => 'City', 'name' => 'Doboj'],
                ['@type' => 'Country', 'name' => 'Bosna i Hercegovina'],
            ],
            'address' => [
                '@type' => 'PostalAddress',
                'streetAddress' => $address,
                'addressLocality' => 'Doboj',
                'postalCode' => '74000',
                'addressCountry' => 'BA',
            ],
            'openingHoursSpecification' => [
                [
                    '@type' => 'OpeningHoursSpecification',
                    'dayOfWeek' => ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                    'opens' => '07:00',
                    'closes' => '20:00',
                ],
                [
                    '@type' => 'OpeningHoursSpecification',
                    'dayOfWeek' => ['Saturday'],
                    'opens' => '08:00',
                    'closes' => '14:00',
                ],
            ],
            'sameAs' => array_values(array_filter([
                SiteSetting::val('facebook', 'https://www.facebook.com/p/Zdravstvena-ustanova-DR-BRKI%C4%86-Doboj-100086745097635/'),
                SiteSetting::val('instagram', 'https://www.instagram.com/drbrkic/'),
                SiteSetting::val('linkedin', 'https://www.linkedin.com/company/dr-brkic'),
            ])),
            'foundingDate' => '2006',
            'medicalSpecialty' => [
                'Radiography',
                'PrimaryCare',
                'OccupationalTherapy',
                'PhysicalTherapy',
                'LaboratoryScience',
            ],
        ];
    }

    /**
     * Breadcrumb JSON-LD.
     *
     * @param  array<int, array{name: string, path: string}>  $items
     * @return array<string, mixed>
     */
    public static function breadcrumbs(array $items): array
    {
        $url = rtrim(config('app.url'), '/');

        return [
            '@context' => 'https://schema.org',
            '@type' => 'BreadcrumbList',
            'itemListElement' => collect($items)->values()->map(fn ($item, $i) => [
                '@type' => 'ListItem',
                'position' => $i + 1,
                'name' => $item['name'],
                'item' => $url.($item['path'] === '/' ? '/' : '/'.ltrim($item['path'], '/')),
            ])->all(),
        ];
    }

    /**
     * WebSite node linked to the clinic entity.
     *
     * @return array<string, mixed>
     */
    public static function website(): array
    {
        $url = rtrim(config('app.url'), '/');

        return [
            '@context' => 'https://schema.org',
            '@type' => 'WebSite',
            '@id' => $url.'/#website',
            'name' => SiteSetting::val('site_name', 'ZU SC Dr Brkić'),
            'url' => $url.'/',
            'inLanguage' => 'bs',
            'description' => SiteSetting::val('meta_description'),
            'publisher' => ['@id' => $url.'/#clinic'],
        ];
    }

    /**
     * FAQPage schema. Returns null when there are no complete pairs.
     *
     * @param  array<int, array<string, mixed>>  $faq
     * @return array<string, mixed>|null
     */
    public static function faqPage(array $faq): ?array
    {
        $entities = [];

        foreach ($faq as $item) {
            $question = trim((string) ($item['question'] ?? ''));
            $answer = trim((string) ($item['answer'] ?? ''));

            if ($question === '' || $answer === '') {
                continue;
            }

            $entities[] = [
                '@type' => 'Question',
                'name' => $question,
                'acceptedAnswer' => [
                    '@type' => 'Answer',
                    'text' => $answer,
                ],
            ];
        }

        if ($entities === []) {
            return null;
        }

        return [
            '@context' => 'https://schema.org',
            '@type' => 'FAQPage',
            'mainEntity' => $entities,
        ];
    }
}
