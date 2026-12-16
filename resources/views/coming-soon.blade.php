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
            color: #14312e;
            font-family: Montserrat, system-ui, sans-serif;
            background:
                radial-gradient(ellipse 70% 45% at 8% 0%, rgba(12, 149, 146, 0.16), transparent 55%),
                radial-gradient(ellipse 55% 40% at 100% 100%, rgba(10, 122, 114, 0.12), transparent 50%),
                #f3f6f5;
        }
        .gate {
            min-height: 100dvh;
            min-height: 100svh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding:
                max(1rem, env(safe-area-inset-top))
                max(1rem, env(safe-area-inset-right))
                max(1rem, env(safe-area-inset-bottom))
                max(1rem, env(safe-area-inset-left));
        }
        .panel {
            width: min(58rem, 100%);
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: clamp(1.25rem, 3vh, 2.25rem);
            padding: clamp(1.25rem, 3vw, 2.75rem);
            border: 1px solid rgba(255, 255, 255, 0.75);
            border-radius: clamp(1.25rem, 2.5vw, 2rem);
            background: rgba(255, 255, 255, 0.78);
            box-shadow: 0 24px 70px rgba(8, 40, 36, 0.08);
            backdrop-filter: blur(18px);
        }
        .stage {
            width: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: clamp(0.85rem, 2.4vh, 1.75rem);
        }
        .gate-logo {
            width: min(18rem, 78vw);
            height: auto;
        }
        .landing-badge-wrap {
            width: clamp(9.5rem, 46vw, 15.5rem);
            width: clamp(9.5rem, min(46vw, 34vh), 16.5rem);
        }
        #badge { display: block; width: 100%; height: auto; }
        form {
            width: min(26rem, 100%);
            display: flex;
            flex-direction: column;
            gap: 0.7rem;
        }
        label {
            font-size: 0.72rem;
            font-weight: 600;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            color: #3d6b66;
        }
        .field {
            display: flex;
            flex-direction: column;
            gap: 0.65rem;
        }
        input {
            width: 100%;
            min-height: 3.15rem;
            border: 1px solid #d5e2df;
            background: #fff;
            border-radius: 999px;
            padding: 0.85rem 1.15rem;
            font: inherit;
            font-size: 1rem;
            color: #14312e;
            box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.8);
        }
        input:focus {
            outline: none;
            border-color: #0a8784;
            box-shadow: 0 0 0 4px rgba(10, 135, 132, 0.16);
        }
        button {
            min-height: 3.15rem;
            border: 0;
            border-radius: 999px;
            background: #0a7a72;
            color: #fff;
            font: inherit;
            font-size: 0.98rem;
            font-weight: 600;
            padding: 0.85rem 1.35rem;
            cursor: pointer;
            transition: background 0.15s ease, transform 0.15s ease;
        }
        button:hover { background: #08645e; }
        button:active { transform: translateY(1px); }
        .error { margin: 0; color: #9f2d2d; font-size: 0.9rem; text-align: center; }
        @media (min-width: 640px) {
            .field { flex-direction: row; align-items: center; }
            input { flex: 1; }
            button { flex: 0 0 auto; padding-inline: 1.6rem; }
        }
        @media (min-width: 840px) {
            .stage {
                flex-direction: row;
                justify-content: center;
                gap: clamp(2rem, 5vw, 4.5rem);
            }
            .gate-logo { width: min(22rem, 34vw); }
            .landing-badge-wrap { width: clamp(13rem, 24vw, 17.5rem); }
        }
        @media (max-height: 740px) and (orientation: landscape) {
            .gate { align-items: center; }
            .panel {
                flex-direction: row;
                align-items: center;
                justify-content: center;
                gap: 1.5rem;
                padding: 1rem 1.25rem;
            }
            .stage { width: auto; flex-direction: row; gap: 1.25rem; }
            .gate-logo { width: min(13rem, 28vw); }
            .landing-badge-wrap { width: min(8.75rem, 30vh); }
            form { width: min(16rem, 32vw); }
            .field { flex-direction: column; }
        }
    </style>
</head>
<body>
<main class="gate">
<div class="panel">
<div class="stage">
    <img class="gate-logo" src="{{ asset('images/logo-dr-brkic.png') }}" width="505" height="305" alt="ZU SC Dr Brkić">

    <div id="landing-frame" class="landing-badge-wrap">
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
</div>

    <form method="post" action="{{ route('coming-soon.unlock') }}">
        @csrf
        <label for="lozinka">Lozinka</label>
        <div class="field">
            <input id="lozinka" name="password" type="password" autocomplete="current-password" placeholder="Unesite lozinku" required>
            <button type="submit">Pristup</button>
        </div>
        @if (!empty($error ?? null))
            <p class="error" role="alert">{{ $error }}</p>
        @endif
    </form>
</div>
</main>
<script src="{{ asset('coming-soon/landing.js') }}?v=4"></script>
@include('partials.cookie-consent')
</body>
</html>
