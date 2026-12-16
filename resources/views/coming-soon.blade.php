<!DOCTYPE html>
<html lang="bs">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
    <meta name="theme-color" content="#f4f7f6">
    <title>ZU SC Dr Brkić</title>
    <meta name="robots" content="noindex, nofollow">
    <link rel="icon" type="image/png" href="{{ asset('favicon.png') }}">
    <style>
        @font-face {
            font-family: "Montserrat";
            src: url("{{ asset('coming-soon/assets/fonts/Montserrat.ttf') }}") format("truetype");
            font-weight: 100 900;
            font-display: swap;
        }
        * { box-sizing: border-box; }
        html, body { margin: 0; min-height: 100%; }
        body {
            min-height: 100dvh;
            background: #f4f7f6;
            color: #14312e;
            font-family: Montserrat, system-ui, sans-serif;
        }
        .gate {
            min-height: 100dvh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 1.75rem;
            padding: 2.5rem 1.25rem 3rem;
        }
        .gate-logo {
            width: min(16rem, 72vw);
            height: auto;
        }
        #landing-frame { width: min(16.5rem, 70vw); }
        .landing-badge-wrap { width: 100%; }
        #badge { display: block; width: 100%; height: auto; }
        form {
            width: min(22rem, 100%);
            display: flex;
            flex-direction: column;
            gap: 0.65rem;
        }
        label {
            font-size: 0.78rem;
            font-weight: 600;
            letter-spacing: 0.06em;
            text-transform: uppercase;
            color: #3d6b66;
        }
        input {
            width: 100%;
            border: 1px solid #c5d5d2;
            background: #fff;
            border-radius: 0.65rem;
            padding: 0.85rem 1rem;
            font: inherit;
            font-size: 1rem;
        }
        input:focus { outline: 2px solid #0a8784; border-color: transparent; }
        button {
            border: 0;
            border-radius: 0.65rem;
            background: #0a7a72;
            color: #fff;
            font: inherit;
            font-weight: 600;
            padding: 0.85rem 1rem;
            cursor: pointer;
        }
        button:hover { background: #08645e; }
        .error { margin: 0; color: #9f2d2d; font-size: 0.9rem; }
    </style>
</head>
<body>
<div class="gate" id="landing-frame">
    <img class="gate-logo" src="{{ asset('images/logo-dr-brkic.png') }}" width="505" height="305" alt="ZU SC Dr Brkić">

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

    <form method="post" action="{{ route('coming-soon.unlock') }}">
        @csrf
        <label for="lozinka">Lozinka</label>
        <input id="lozinka" name="password" type="password" autocomplete="current-password" required>
        @if (!empty($error ?? null))
            <p class="error">{{ $error }}</p>
        @endif
        <button type="submit">Pristup</button>
    </form>
</div>
<script src="{{ asset('coming-soon/landing.js') }}?v=3"></script>
</body>
</html>
