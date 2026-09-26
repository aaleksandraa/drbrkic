@php
    $seo = $seo ?? null;
    $origin = rtrim(config('app.url'), '/');
@endphp
@if (is_array($seo))
    <title data-inertia="">{{ $seo['title'] ?? config('app.name') }}</title>
    <meta data-inertia="description" name="description" content="{{ $seo['description'] ?? '' }}" />
    <meta data-inertia="robots" name="robots" content="{{ $seo['robots'] ?? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' }}" />
    <link data-inertia="canonical" rel="canonical" href="{{ $seo['canonical'] ?? $origin.'/' }}" />
    <link data-inertia="hreflang-bs" rel="alternate" hreflang="bs" href="{{ $seo['canonical'] ?? $origin.'/' }}" />
    <link data-inertia="hreflang-default" rel="alternate" hreflang="x-default" href="{{ $seo['canonical'] ?? $origin.'/' }}" />
    <meta data-inertia="og:title" property="og:title" content="{{ $seo['ogTitle'] ?? '' }}" />
    <meta data-inertia="og:description" property="og:description" content="{{ $seo['ogDescription'] ?? '' }}" />
    <meta data-inertia="og:type" property="og:type" content="{{ $seo['ogType'] ?? 'website' }}" />
    <meta data-inertia="og:url" property="og:url" content="{{ $seo['canonical'] ?? $origin.'/' }}" />
    <meta data-inertia="og:image" property="og:image" content="{{ $seo['ogImage'] ?? '' }}" />
    <meta data-inertia="og:locale" property="og:locale" content="bs_BA" />
    <meta data-inertia="og:site_name" property="og:site_name" content="{{ $seo['siteName'] ?? 'ZU SC Dr Brkić' }}" />
    <meta data-inertia="twitter:card" name="twitter:card" content="summary_large_image" />
    <meta data-inertia="twitter:title" name="twitter:title" content="{{ $seo['ogTitle'] ?? '' }}" />
    <meta data-inertia="twitter:description" name="twitter:description" content="{{ $seo['ogDescription'] ?? '' }}" />
    <meta data-inertia="twitter:image" name="twitter:image" content="{{ $seo['ogImage'] ?? '' }}" />
    <meta data-inertia="geo.region" name="geo.region" content="BA-SRP" />
    <meta data-inertia="geo.placename" name="geo.placename" content="Doboj" />
    @foreach (($seo['jsonLd'] ?? []) as $index => $schema)
        <script data-inertia="jsonld-{{ $index }}" type="application/ld+json">{!! json_encode($schema, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) !!}</script>
    @endforeach
@endif
<link data-inertia="llms" rel="alternate" type="text/plain" href="{{ $origin }}/llms.txt" title="llms.txt" />
<link data-inertia="llms-full" rel="alternate" type="text/plain" href="{{ $origin }}/llms-full.txt" title="llms-full.txt" />
<link data-inertia="sitemap" rel="sitemap" type="application/xml" title="Sitemap" href="{{ $origin }}/sitemap.xml" />
