<?php

namespace App\Support;

class DepartmentHero
{
    public const DEFAULT_KEY = 'opste';

    /** @var array<string, string> */
    private const MAP = [
        'radiologija' => 'radiologija',
        'laboratorija' => 'laboratorija',
        'porodicna-medicina' => 'porodicna-medicina',
        'fizijatrija' => 'fizijatrija',
        'medicina-rada' => self::DEFAULT_KEY,
        'specijalisticki-pregledi' => self::DEFAULT_KEY,
    ];

    public static function imageKey(?string $departmentSlug): string
    {
        if ($departmentSlug === null || $departmentSlug === '') {
            return self::DEFAULT_KEY;
        }

        return self::MAP[$departmentSlug] ?? self::DEFAULT_KEY;
    }

    public static function cardPath(?string $departmentSlug): string
    {
        return '/images/odjeljenja/'.self::imageKey($departmentSlug).'.jpg';
    }

    /**
     * Hero photograph for PageHero (responsive srcSet).
     *
     * @return array<string, mixed>
     */
    public static function forSlug(?string $departmentSlug): array
    {
        return self::forKey(self::imageKey($departmentSlug));
    }

    /**
     * @return array<string, mixed>
     */
    public static function forKey(string $key): array
    {
        $base = '/images/odjeljenja/'.$key;

        return [
            'src' => $base.'.jpg',
            'webp' => $base.'.webp',
            'srcSet' => $base.'-768.jpg 768w, '.$base.'-1280.jpg 1280w, '.$base.'-1600.jpg 1600w',
            'webpSrcSet' => $base.'-768.webp 768w, '.$base.'-1280.webp 1280w, '.$base.'-1600.webp 1600w',
            'position' => $key === self::DEFAULT_KEY ? 'object-[center_42%]' : 'object-center',
        ];
    }

    public static function default(): array
    {
        return self::forKey(self::DEFAULT_KEY);
    }
}