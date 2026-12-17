<?php

namespace App\Support;

class LegacyRedirect
{
    /** @var array<string, string> */
    private const EXACT = [
        'nasi-doktori' => '/doktori',
        'neuropsihijatrija' => '/odjeljenja/specijalisticki-pregledi',
        'neouropsihijatrija' => '/odjeljenja/specijalisticki-pregledi',
        'neurohirurg' => '/odjeljenja/specijalisticki-pregledi',
        'djeciji-kardiolog' => '/odjeljenja/specijalisticki-pregledi',
        'odjeljenja3' => '/',
        'sluzba-fizikalne-medicine' => '/odjeljenja/fizijatrija',
        'dr-brkic-zdravstvena-ustanova' => '/o-nama',
        'gallery-2-columns' => '/o-nama',
        'blog' => '/novosti',
        'feed' => '/novosti',
        'zakazivanje-termina' => '/kontakt',
        'ct-aparat-u-bih-canon-aquilion-lightning-160-slojeva' => '/novosti/ct-aparat-u-bih-canon-aquilion-lightning-160-slojeva',
        'magnetna-rezonanca-srca-2' => '/usluge/magnetna-rezonanca',
        'dopler-krvnih-sudova-glave-i-vrata-2' => '/usluge/ultrazvuk',
        'rak-dojke' => '/usluge/rtg-i-mamografija',
        'besplatan-skrining-sluha' => '/odjeljenja/medicina-rada',
    ];

    /** @var array<string, string> */
    private const DEPARTMENTS = [
        'radiologija' => '/odjeljenja/radiologija',
        'laboratorija' => '/odjeljenja/laboratorija',
        'porodicna-medicina' => '/odjeljenja/porodicna-medicina',
        'medicina-rada' => '/odjeljenja/medicina-rada',
        'fizijatrija' => '/odjeljenja/fizijatrija',
        'specijalisticki-pregledi' => '/odjeljenja/specijalisticki-pregledi',
    ];

    /** @var array<string, string> */
    private const GALLERY = [
        'kardiologija' => '/odjeljenja/specijalisticki-pregledi',
        'endoskopija' => '/odjeljenja/specijalisticki-pregledi',
        'orl' => '/odjeljenja/specijalisticki-pregledi',
        'ginekologija' => '/odjeljenja/specijalisticki-pregledi',
        'ergometrija' => '/odjeljenja/specijalisticki-pregledi',
        'kolonoskopija-i-gastroskopija' => '/odjeljenja/specijalisticki-pregledi',
        'fizijatrija' => '/odjeljenja/fizijatrija',
        'laboratorija' => '/odjeljenja/laboratorija',
        'radiologija' => '/odjeljenja/radiologija',
        'odjel-radiologije' => '/odjeljenja/radiologija',
        'medicina-rada' => '/odjeljenja/medicina-rada',
        'ct' => '/usluge/ct-dijagnostika',
        'rtg' => '/usluge/rtg-i-mamografija',
        'magnet' => '/usluge/magnetna-rezonanca',
    ];

    /** @var array<string, string> */
    private const CATEGORIES = [
        'news' => '/novosti',
        'vijesti' => '/novosti',
        'specijalisti' => '/odjeljenja/specijalisticki-pregledi',
        'kardiolog' => '/odjeljenja/specijalisticki-pregledi',
        'ginekolog' => '/odjeljenja/specijalisticki-pregledi',
        'pulmolog' => '/odjeljenja/specijalisticki-pregledi',
        'gastroenterolog' => '/odjeljenja/specijalisticki-pregledi',
        'hirurg' => '/odjeljenja/specijalisticki-pregledi',
        'torakalni-hirurg' => '/odjeljenja/specijalisticki-pregledi',
        'neurohirurg' => '/odjeljenja/specijalisticki-pregledi',
        'reumatologija' => '/odjeljenja/specijalisticki-pregledi',
        'onkolog' => '/odjeljenja/specijalisticki-pregledi',
        'eeg' => '/odjeljenja/specijalisticki-pregledi',
        'neouropsihijatrija' => '/odjeljenja/specijalisticki-pregledi',
        'fizijatar' => '/odjeljenja/fizijatrija',
        'skrining-sluha' => '/odjeljenja/medicina-rada',
        'mr-srca' => '/usluge/magnetna-rezonanca',
    ];

    public static function target(string $path): ?string
    {
        $path = strtolower(rawurldecode(trim($path, '/')));

        if ($path === '' || self::staysMissing($path)) {
            return null;
        }

        return self::specific($path) ?? '/';
    }

    private static function specific(string $path): ?string
    {
        if (isset(self::EXACT[$path])) {
            return self::EXACT[$path];
        }

        if (preg_match('#^(?:odjeljenje|departments_category)/([a-z0-9-]+)#', $path, $match)) {
            return self::DEPARTMENTS[$match[1]] ?? null;
        }

        if (preg_match('#^medicenter_gallery_category/([a-z0-9-]+)#', $path, $match)) {
            return self::GALLERY[$match[1]] ?? null;
        }

        if (preg_match('#^category/([a-z0-9-]+)#', $path, $match)) {
            return self::CATEGORIES[$match[1]] ?? '/novosti';
        }

        if (
            str_starts_with($path, 'posjeta-')
            || str_starts_with($path, 'termini-')
            || str_starts_with($path, 'specijalista-')
            || str_starts_with($path, 'dostupni-termini')
        ) {
            return '/';
        }

        if (preg_match('#^(?:tag|author|page|comments)(?:/|$)#', $path) || preg_match('#^\d{4}/\d{2}#', $path)) {
            return '/novosti';
        }

        return null;
    }

    private static function staysMissing(string $path): bool
    {
        if (preg_match('/\.(?:php|phtml|js|css|map|xml|json|jpe?g|png|gif|webp|svg|ico|woff2?|ttf|pdf|zip|gz|txt)$/', $path)) {
            return true;
        }

        return str_starts_with($path, 'wp-')
            || str_starts_with($path, 'wordpress')
            || str_starts_with($path, '.well-known')
            || str_starts_with($path, 'cgi-bin')
            || str_contains($path, '..');
    }
}
