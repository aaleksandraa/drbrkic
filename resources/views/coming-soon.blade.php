<!DOCTYPE html>
<html lang="bs">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
    <meta name="theme-color" content="#0d1b1f">
    <title>ZU SC Dr Brkić · Uskoro</title>
    <meta name="description" content="Specijalistički centar Dr Brkić, Doboj — 20 godina sa vama. Nova web stranica uskoro.">
    <meta name="robots" content="noindex, nofollow">
    <link rel="stylesheet" href="{{ asset('coming-soon/style-landing.css') }}?v=2">
</head>
<body class="landing-page">
<div class="landing">
    <main class="landing-frame" id="landing-frame">
        <div class="landing-photo" aria-hidden="true">
            <img src="{{ asset('coming-soon/glavna slika.jpg') }}" alt="">
            <div class="landing-sun"></div>
        </div>

        <div class="landing-content">
            <img
                class="landing-logo"
                src="{{ asset('coming-soon/bedz.png') }}"
                width="505"
                height="305"
                alt="ZU SC Dr Brkić"
            >

            <div class="landing-badge-wrap">
                <svg id="badge" viewBox="0 0 1037 1121" role="img" aria-label="20 godina">
                    <defs>
                        <radialGradient id="discGrad" cx="66%" cy="28%" r="85%">
                            <stop offset="0" stop-color="#0c9592"/>
                            <stop offset="0.55" stop-color="#0a8784"/>
                            <stop offset="1" stop-color="#067a77"/>
                        </radialGradient>
                        <radialGradient id="glareGrad">
                            <stop offset="0" stop-color="#fff" stop-opacity="0.22"/>
                            <stop offset="1" stop-color="#fff" stop-opacity="0"/>
                        </radialGradient>
                        <linearGradient id="shineGrad" x1="0" x2="1" y1="0" y2="0">
                            <stop offset="0" stop-color="#fff" stop-opacity="0"/>
                            <stop offset="0.5" stop-color="#fff" stop-opacity="0.28"/>
                            <stop offset="1" stop-color="#fff" stop-opacity="0"/>
                        </linearGradient>
                        <filter id="discShadow" x="-20%" y="-20%" width="140%" height="150%">
                            <feDropShadow dx="0" dy="20" stdDeviation="18" flood-color="#00302e" flood-opacity="0.32"/>
                        </filter>
                        <filter id="pulseBlur" x="-50%" y="-50%" width="200%" height="200%">
                            <feGaussianBlur stdDeviation="22"/>
                        </filter>
                        <clipPath id="discClip"><circle cx="521" cy="549" r="489"/></clipPath>
                    </defs>
                    <g id="badgePulse">
                        <circle id="pulseGlow" cx="521" cy="549" r="489" fill="#1fbba6" filter="url(#pulseBlur)" opacity="0"/>
                        <circle cx="521" cy="549" r="489" fill="url(#discGrad)" filter="url(#discShadow)"/>
                        <circle cx="521" cy="549" r="473" fill="none" stroke="#fff" stroke-width="7"/>
                        <g id="arcs" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"></g>
                        <g id="ringText" fill="#fff" font-family="Montserrat, sans-serif" font-weight="400"></g>
                        <g id="dots" fill="#fff"></g>
                        <g id="numFit"><text id="num" fill="#fff" font-family="Montserrat, sans-serif" font-weight="700" text-anchor="middle">0</text></g>
                        <g id="godFit"><text id="god" fill="#fff" font-family="Montserrat, sans-serif" font-weight="600" text-anchor="middle">GODINA</text></g>
                        <g transform="translate(456.4 866.4) scale(1.29)">
                            <path fill="none" stroke="#fff" stroke-width="10.8" stroke-linejoin="round"
                                  d="M50,88 C20,65 2,48 2,28 C2,12 14,2 28,2 C38,2 46,8 50,16 C54,8 62,2 72,2 C86,2 98,12 98,28 C98,48 80,65 50,88 Z"/>
                        </g>
                        <g clip-path="url(#discClip)">
                            <rect x="-500" y="-100" width="220" height="1400" fill="url(#shineGrad)" transform="rotate(18 521 549)" opacity="0.85"/>
                            <circle id="glare" cx="380" cy="300" r="430" fill="url(#glareGrad)" opacity="0"/>
                        </g>
                    </g>
                </svg>
            </div>

            <footer class="landing-footer">
                <svg class="landing-wave" viewBox="0 0 1080 280" preserveAspectRatio="none" aria-hidden="true">
                    <path fill="#1fbba6" d="M-40,118 C120,48 260,168 420,98 S760,38 940,108 1080,98 1120,118 L1080,280 L-40,280 Z"/>
                </svg>
                <p class="landing-tagline">Uskoro nova web stranica</p>
            </footer>
        </div>

        <canvas class="landing-confetti" id="landing-confetti" aria-hidden="true"></canvas>
    </main>
</div>
<script src="{{ asset('coming-soon/landing.js') }}?v=2"></script>
</body>
</html>