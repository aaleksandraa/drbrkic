<!DOCTYPE html>
<html lang="bs">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
    <base href="{{ rtrim(asset('coming-soon'), '/') }}/">
    <title>ZU SC Dr Brkić · 20 godina sa vama</title>
    <meta name="description" content="Specijalistički centar Dr Brkić, Doboj — 20 godina sa vama. Novi web uskoro.">
    <meta name="robots" content="noindex, nofollow">
    <link rel="stylesheet" href="style.css?v=4">
    <link rel="stylesheet" href="style-portrait.css?v=2">
    <style>
        #ref, #hint { display: none !important; }
        html, body { min-height: 100dvh; min-height: 100svh; touch-action: manipulation; }
        #stage { will-change: transform; }
        @media (max-width: 640px) {
            #waveText { max-width: 94vw; text-align: center; white-space: normal; line-height: 1.15 !important; }
            #waveText span { display: inline !important; }
        }
    </style>
</head>
<body>
<script>
    document.body.classList.toggle(
        'portrait',
        window.innerWidth < window.innerHeight || window.innerWidth <= 900
    );
</script>
<div id="stage">
    <div id="bgWrap">
        <div id="bg"><img src="glavna slika.jpg" alt=""></div>
    </div>
    <div id="sun"></div>

    <svg id="birds" viewBox="0 0 1920 1080"></svg>

    <svg id="waveSvg" viewBox="0 0 1920 1080"><path id="wavePath" fill="#1fbba6"/></svg>
    <div id="waveText"></div>

    <div id="logoWrap"><div id="logo"></div></div>

    <div id="badgeTilt">
        <svg id="badge" viewBox="0 0 1037 1121">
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
            <g id="badgeFloat">
                <g id="ripples"></g>
                <g id="badgeClick">
                    <g id="badgePulse">
                        <g id="badgeSpin">
                            <circle id="pulseGlow" cx="521" cy="549" r="489" fill="#1fbba6" filter="url(#pulseBlur)" opacity="0"/>
                            <circle id="disc" cx="521" cy="549" r="489" fill="url(#discGrad)" filter="url(#discShadow)"/>
                            <circle id="outerRing" cx="521" cy="549" r="473" fill="none" stroke="#fff" stroke-width="7"/>
                            <g id="arcs" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"></g>
                            <g id="ringText" fill="#fff" font-family="Montserrat" font-weight="400"></g>
                            <g id="dots" fill="#fff"></g>
                            <g id="numFit"><text id="num" fill="#fff" font-family="Montserrat" font-weight="700" text-anchor="middle">20</text></g>
                            <g id="godFit"><text id="god" fill="#fff" font-family="Montserrat" font-weight="600" text-anchor="middle">GODINA</text></g>
                            <g transform="translate(456.4 866.4) scale(1.29)">
                                <path id="heart" fill="none" stroke="#fff" stroke-width="10.8" stroke-linejoin="round"
                                      d="M50,88 C20,65 2,48 2,28 C2,12 14,2 28,2 C38,2 46,8 50,16 C54,8 62,2 72,2 C86,2 98,12 98,28 C98,48 80,65 50,88 Z"/>
                            </g>
                            <g clip-path="url(#discClip)">
                                <rect id="shine" x="-500" y="-100" width="220" height="1400" fill="url(#shineGrad)" transform="rotate(18 521 549)"/>
                                <circle id="glare" cx="380" cy="300" r="430" fill="url(#glareGrad)" opacity="0"/>
                            </g>
                        </g>
                    </g>
                </g>
            </g>
        </svg>
    </div>

    <canvas id="fx" width="1920" height="1080"></canvas>
    <img id="ref" src="finalni polozaj.jpg" alt="">
</div>

<script>
    (function () {
        var portrait = document.body.classList.contains('portrait');
        var fx = document.getElementById('fx');
        if (fx) {
            fx.width = portrait ? 1080 : 1920;
            fx.height = portrait ? 1920 : 1080;
        }
        var last = portrait;
        window.addEventListener('resize', function () {
            var now = window.innerWidth < window.innerHeight || window.innerWidth <= 900;
            if (now !== last) {
                location.reload();
            }
        });
    })();
</script>
<script src="assets/js/gsap.min.js"></script>
<script src="main.js?v=7"></script>
</body>
</html>