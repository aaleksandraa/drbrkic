@php
    $tracking = \App\Support\Tracking::forLayout();
    $track = ! request()->is('admin', 'admin/*');
@endphp
@if ($track && $tracking['verification'])
    <meta name="google-site-verification" content="{{ $tracking['verification'] }}" />
@endif
@if ($track && $tracking['enabled'])
    <script>
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        (function () {
            var choice = 'denied';
            try {
                if (localStorage.getItem('drbrkic-analytics') === 'granted') choice = 'granted';
            } catch (e) {}
            gtag('consent', 'default', {
                analytics_storage: choice,
                ad_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied',
                functionality_storage: 'denied',
                personalization_storage: 'denied',
                security_storage: 'granted',
                wait_for_update: 500
            });
        })();
    </script>
    @if ($tracking['gtm'])
        <script>
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','{{ $tracking['gtm'] }}');
        </script>
    @elseif ($tracking['ga4'])
        <script async src="https://www.googletagmanager.com/gtag/js?id={{ $tracking['ga4'] }}"></script>
        <script>
            gtag('js', new Date());
            gtag('config', '{{ $tracking['ga4'] }}', { anonymize_ip: true });
        </script>
    @endif
@endif
