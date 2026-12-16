<!DOCTYPE html>
<html lang="bs">
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#0d3d36" />
    <link rel="icon" type="image/png" href="/favicon.png" />
    @include('partials.seo', ['seo' => $page['props']['seo'] ?? null])
    @include('partials.tracking')
    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.tsx'])
    @inertiaHead
</head>
<body class="antialiased">
    @php $gtm = request()->is('admin', 'admin/*') ? null : \App\Support\Tracking::forLayout()['gtm']; @endphp
    @if ($gtm)
        <noscript><iframe src="https://www.googletagmanager.com/ns.html?id={{ $gtm }}" height="0" width="0" style="display:none;visibility:hidden" title="Google Tag Manager"></iframe></noscript>
    @endif
    @inertia
    @unless(request()->is('admin', 'admin/*'))
        @include('partials.cookie-consent')
    @endunless
</body>
</html>
