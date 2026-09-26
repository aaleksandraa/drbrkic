<?php

namespace App\Support;

use App\Models\SiteSetting;

class Tracking
{
    /**
     * @var array<string, array{config: string, setting: string, pattern: string}>
     */
    private const CHANNELS = [
        'ga4' => [
            'config' => 'seo.ga4_measurement_id',
            'setting' => 'ga4_id',
            'pattern' => '/^G-[A-Z0-9]{4,32}$/',
        ],
        'gtm' => [
            'config' => 'seo.gtm_container_id',
            'setting' => 'gtm_id',
            'pattern' => '/^GTM-[A-Z0-9]{4,32}$/',
        ],
        'gsc' => [
            'config' => 'seo.google_site_verification',
            'setting' => 'gsc_verification',
            'pattern' => '/^[A-Za-z0-9_+\/=-]{8,200}$/',
        ],
    ];

    public static function locked(string $channel): bool
    {
        return self::environmentValue($channel) !== null;
    }

    /**
     * Values used in the document head. Tag Manager wins over a direct GA4 tag
     * so the same visit is not counted twice.
     *
     * @return array{ga4: ?string, gtm: ?string, verification: ?string, enabled: bool}
     */
    public static function forLayout(): array
    {
        $gtm = self::active('gtm');
        $ga4 = $gtm ? null : self::active('ga4');

        return [
            'ga4' => $ga4,
            'gtm' => $gtm,
            'verification' => self::active('gsc'),
            'enabled' => $ga4 !== null || $gtm !== null,
        ];
    }

    public static function enabled(): bool
    {
        return self::forLayout()['enabled'];
    }

    /**
     * State for the admin form.
     *
     * @return array{value: string, locked: bool, active: bool, source: ?string, invalid: bool}
     */
    public static function describe(string $channel): array
    {
        $environment = self::environmentValue($channel);
        $stored = self::storedValue($channel);
        $candidate = $environment ?? $stored;
        $active = self::active($channel);

        if ($channel === 'ga4' && self::active('gtm') !== null) {
            $active = null;
        }

        return [
            'value' => $candidate ?? '',
            'locked' => $environment !== null,
            'active' => $active !== null,
            'source' => $environment !== null ? 'env' : ($stored !== null ? 'admin' : null),
            'invalid' => $candidate !== null && ! self::matches($channel, $candidate),
        ];
    }

    public static function normalizeId(mixed $value): ?string
    {
        $value = strtoupper((string) preg_replace('/\s+/', '', trim((string) $value)));

        return $value === '' ? null : $value;
    }

    public static function normalizeVerification(mixed $value): ?string
    {
        $value = trim((string) $value);

        if ($value === '') {
            return null;
        }

        if (preg_match('/content\s*=\s*["\']([^"\']+)["\']/i', $value, $matches)) {
            $value = trim($matches[1]);
        }

        return $value === '' ? null : $value;
    }

    private static function active(string $channel): ?string
    {
        $value = self::environmentValue($channel) ?? self::storedValue($channel);

        return ($value !== null && self::matches($channel, $value)) ? $value : null;
    }

    private static function environmentValue(string $channel): ?string
    {
        $raw = config(self::CHANNELS[$channel]['config']);

        if (! is_string($raw) || trim($raw) === '') {
            return null;
        }

        return $channel === 'gsc'
            ? self::normalizeVerification($raw)
            : self::normalizeId($raw);
    }

    private static function storedValue(string $channel): ?string
    {
        $raw = SiteSetting::val(self::CHANNELS[$channel]['setting']);

        if (! is_string($raw) || trim($raw) === '') {
            return null;
        }

        return $channel === 'gsc'
            ? self::normalizeVerification($raw)
            : self::normalizeId($raw);
    }

    private static function matches(string $channel, string $value): bool
    {
        return preg_match(self::CHANNELS[$channel]['pattern'], $value) === 1;
    }
}
