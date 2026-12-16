import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';

const CX = 521;
const CY = 549;

const RING: [string, number][] = [
    ['I', 144.5], ['S', 151], ['K', 159.75], ['U', 168.75], ['S', 177.75], ['T', 185.5], ['V', 193.75], ['A', 202.75],
    ['P', 233], ['O', 241.25], ['V', 249.75], ['J', 256.5], ['E', 264.5], ['R', 272.5], ['E', 280.75], ['N', 289.25], ['J', 296.75], ['A', 304.5],
    ['P', 328.75], ['O', 336.5], ['S', 344], ['V', 351], ['E', 358.75], ['Ć', 366.25], ['E', 374.25], ['N', 381.75], ['O', 390.25], ['S', 397.75], ['T', 404.75], ['I', 410.25],
];

function polar(r: number, deg: number): [number, number] {
    const a = (deg * Math.PI) / 180;
    return [CX + r * Math.cos(a), CY + r * Math.sin(a)];
}

function arcPath(r: number, a0: number, a1: number): string {
    const [x0, y0] = polar(r, a0);
    const [x1, y1] = polar(r, a1);
    return `M${x0},${y0} A${r},${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1},${y1}`;
}

const ARCS: [number, number][] = [
    [110, 220],
    [-122, -58],
    [-39, 70],
];

interface AnniversaryBadgeProps {
    className?: string;
    /** 0–20; animira se kad uđe u viewport */
    animateCount?: boolean;
    size?: 'default' | 'sm' | 'hero';
}

const sizeClasses = {
    default: 'w-full max-w-[min(100%,22rem)] sm:max-w-sm lg:max-w-md lg:mx-0',
    sm: 'w-full max-w-[6.75rem] sm:max-w-[7.5rem]',
    hero: 'w-full max-w-[9.5rem] sm:max-w-[10.5rem] lg:max-w-[14.5rem] xl:max-w-[15.5rem]',
} as const;

export default function AnniversaryBadge({
    className = '',
    animateCount = true,
    size = 'default',
}: AnniversaryBadgeProps) {
    const uid = useId().replace(/:/g, '');
    const wrapRef = useRef<HTMLDivElement>(null);
    const tiltRef = useRef<HTMLDivElement>(null);
    const glareRef = useRef<SVGCircleElement>(null);
    const pulseGlowRef = useRef<SVGCircleElement>(null);
    const pulseGroupRef = useRef<SVGGElement>(null);
    const numRef = useRef<SVGTextElement>(null);
    const godRef = useRef<SVGTextElement>(null);
    const numFitRef = useRef<SVGGElement>(null);
    const godFitRef = useRef<SVGGElement>(null);
    const ringRef = useRef<SVGGElement>(null);

    const [displayNum, setDisplayNum] = useState(animateCount ? 0 : 20);
    const glareOpacity = useRef(0.35);
    const pointer = useRef({ x: 0, y: 0, tx: 0, ty: 0, inside: false });

    useLayoutEffect(() => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx || !numRef.current || !godRef.current || !numFitRef.current || !godFitRef.current || !ringRef.current) {
            return;
        }

        const measure = (text: string, font: string) => {
            ctx.font = font;
            ctx.textAlign = 'center';
            return ctx.measureText(text);
        };

        const fit = (
            textEl: SVGTextElement,
            wrap: SVGGElement,
            str: string,
            weight: number,
            x0: number,
            x1: number,
            y0: number,
            y1: number,
        ) => {
            const m = measure(str, `${weight} 100px Montserrat, sans-serif`);
            const asc = m.actualBoundingBoxAscent;
            const desc = Math.max(0, m.actualBoundingBoxDescent);
            const size = (100 * (y1 - y0)) / (asc + desc);
            const k = size / 100;
            const inkW = (m.actualBoundingBoxLeft + m.actualBoundingBoxRight) * k;
            const inkCenter = ((m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2) * k;
            const sx = (x1 - x0) / inkW;
            const ox = (x0 + x1) / 2 - inkCenter * sx;
            textEl.setAttribute('font-size', size.toFixed(2));
            wrap.setAttribute('transform', `translate(${ox.toFixed(2)} ${(y1 - desc * k).toFixed(2)}) scale(${sx.toFixed(4)} 1)`);
        };

        fit(numRef.current, numFitRef.current, String(displayNum), 700, 306, 755, 340, 650);
        fit(godRef.current, godFitRef.current, 'GODINA', 600, 351, 693, 705, 768);

        const mh = measure('H', '400 100px Montserrat, sans-serif');
        const ringSize = (56 / mh.actualBoundingBoxAscent) * 100;
        ringRef.current.setAttribute('font-size', ringSize.toFixed(2));
    }, [displayNum]);

    useEffect(() => {
        if (!animateCount) return;
        const el = wrapRef.current;
        if (!el) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            setDisplayNum(20);
            return;
        }

        let frame = 0;
        const observer = new IntersectionObserver(
            (entries) => {
                if (!entries[0]?.isIntersecting) return;
                observer.disconnect();
                const start = performance.now();
                const duration = 1500;
                const tick = (now: number) => {
                    const t = Math.min(1, (now - start) / duration);
                    const eased = 1 - (1 - t) ** 3;
                    setDisplayNum(Math.round(eased * 20));
                    if (t < 1) frame = requestAnimationFrame(tick);
                };
                setDisplayNum(0);
                frame = requestAnimationFrame(tick);
            },
            { threshold: 0.3 },
        );
        observer.observe(el);
        return () => {
            observer.disconnect();
            cancelAnimationFrame(frame);
        };
    }, [animateCount]);

    useEffect(() => {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let raf = 0;
        const period = 1.75;
        const start = performance.now();

        const tick = (now: number) => {
            const loopTime = (now - start) / 1000;
            const p = 0.5 - 0.5 * Math.cos((loopTime / period) * Math.PI * 2);
            const s = 1 + 0.028 * p;
            if (pulseGroupRef.current && !reduced) {
                pulseGroupRef.current.setAttribute(
                    'transform',
                    `translate(${CX} ${CY}) scale(${s.toFixed(4)}) translate(${-CX} ${-CY})`,
                );
            }
            if (pulseGlowRef.current && !reduced) {
                pulseGlowRef.current.setAttribute('r', (489 + 34 * p).toFixed(1));
                pulseGlowRef.current.setAttribute('opacity', (0.18 + 0.42 * p).toFixed(3));
            }

            const pr = pointer.current;
            pr.x += (pr.tx - pr.x) * 0.08;
            pr.y += (pr.ty - pr.y) * 0.08;

            if (tiltRef.current) {
                const nx = pr.x;
                const ny = pr.y;
                const rx = Math.max(-1, Math.min(1, ny));
                const ry = Math.max(-1, Math.min(1, nx));
                tiltRef.current.style.transform = `perspective(900px) rotateX(${(-rx * 8).toFixed(2)}deg) rotateY(${(ry * 10).toFixed(2)}deg)`;
            }

            if (glareRef.current) {
                const gx = CX + pr.x * 489 * 0.55;
                const gy = CY + pr.y * 489 * 0.55;
                glareRef.current.setAttribute('cx', gx.toFixed(1));
                glareRef.current.setAttribute('cy', gy.toFixed(1));
                const targetO = pr.inside ? 1 : 0.35;
                glareOpacity.current += (targetO - glareOpacity.current) * 0.06;
                glareRef.current.setAttribute('opacity', glareOpacity.current.toFixed(3));
            }

            raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, []);

    const onPointerMove = (e: React.PointerEvent) => {
        const el = wrapRef.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        pointer.current.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
        pointer.current.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
        pointer.current.inside = true;
    };

    const onPointerLeave = () => {
        pointer.current.inside = false;
        pointer.current.tx = 0;
        pointer.current.ty = 0;
    };

    const ids = {
        discGrad: `discGrad-${uid}`,
        glareGrad: `glareGrad-${uid}`,
        shineGrad: `shineGrad-${uid}`,
        discShadow: `discShadow-${uid}`,
        pulseBlur: `pulseBlur-${uid}`,
        discClip: `discClip-${uid}`,
    };

    return (
        <div
            ref={wrapRef}
            className={`relative mx-auto ${sizeClasses[size]} ${className}`}
            style={{ aspectRatio: '1037 / 1121' }}
            onPointerMove={onPointerMove}
            onPointerLeave={onPointerLeave}
        >
            <div ref={tiltRef} className="size-full" style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}>
                <svg
                    viewBox="0 0 1037 1121"
                    className="size-full overflow-visible drop-shadow-[0_20px_40px_rgba(0,48,46,0.35)]"
                    role="img"
                    aria-label="20 godina — bedž jubileja"
                >
                    <defs>
                        <radialGradient id={ids.discGrad} cx="66%" cy="28%" r="85%">
                            <stop offset="0" stopColor="#0c9592" />
                            <stop offset="0.55" stopColor="#0a8784" />
                            <stop offset="1" stopColor="#067a77" />
                        </radialGradient>
                        <radialGradient id={ids.glareGrad}>
                            <stop offset="0" stopColor="#fff" stopOpacity={0.22} />
                            <stop offset="1" stopColor="#fff" stopOpacity={0} />
                        </radialGradient>
                        <linearGradient id={ids.shineGrad} x1="0" x2="1" y1="0" y2="0">
                            <stop offset="0" stopColor="#fff" stopOpacity={0} />
                            <stop offset="0.5" stopColor="#fff" stopOpacity={0.28} />
                            <stop offset="1" stopColor="#fff" stopOpacity={0} />
                        </linearGradient>
                        <filter id={ids.discShadow} x="-20%" y="-20%" width="140%" height="150%">
                            <feDropShadow dx="0" dy="20" stdDeviation="18" floodColor="#00302e" floodOpacity={0.32} />
                        </filter>
                        <filter id={ids.pulseBlur} x="-50%" y="-50%" width="200%" height="200%">
                            <feGaussianBlur stdDeviation="22" />
                        </filter>
                        <clipPath id={ids.discClip}>
                            <circle cx={CX} cy={CY} r="489" />
                        </clipPath>
                    </defs>
                    <g>
                        <g ref={pulseGroupRef}>
                            <circle
                                ref={pulseGlowRef}
                                cx={CX}
                                cy={CY}
                                r="489"
                                fill="#1fbba6"
                                filter={`url(#${ids.pulseBlur})`}
                                opacity={0}
                            />
                            <circle
                                cx={CX}
                                cy={CY}
                                r="489"
                                fill={`url(#${ids.discGrad})`}
                                filter={`url(#${ids.discShadow})`}
                            />
                            <circle cx={CX} cy={CY} r="473" fill="none" stroke="#fff" strokeWidth="7" />
                            {ARCS.map(([a0, a1]) => (
                                <path
                                    key={`${a0}-${a1}`}
                                    d={arcPath(321, a0, a1)}
                                    fill="none"
                                    stroke="#fff"
                                    strokeWidth="7"
                                    strokeLinecap="round"
                                />
                            ))}
                            <g ref={ringRef} fill="#fff" fontFamily="Montserrat, sans-serif" fontWeight={400}>
                                {RING.map(([ch, deg]) => (
                                    <g key={`${ch}-${deg}`} transform={`rotate(${deg + 90} ${CX} ${CY})`}>
                                        <text x={CX} y={CY - 368} textAnchor="middle">
                                            {ch}
                                        </text>
                                    </g>
                                ))}
                            </g>
                            {[-142, -43.5].map((deg) => {
                                const [x, y] = polar(398, deg);
                                return <circle key={deg} cx={x} cy={y} r="7.5" fill="#fff" />;
                            })}
                            <g ref={numFitRef}>
                                <text
                                    ref={numRef}
                                    fill="#fff"
                                    fontFamily="Montserrat, sans-serif"
                                    fontWeight={700}
                                    textAnchor="middle"
                                >
                                    {displayNum}
                                </text>
                            </g>
                            <g ref={godFitRef}>
                                <text
                                    ref={godRef}
                                    fill="#fff"
                                    fontFamily="Montserrat, sans-serif"
                                    fontWeight={600}
                                    textAnchor="middle"
                                >
                                    GODINA
                                </text>
                            </g>
                            <g transform="translate(456.4 866.4) scale(1.29)">
                                <path
                                    fill="none"
                                    stroke="#fff"
                                    strokeWidth="10.8"
                                    strokeLinejoin="round"
                                    d="M50,88 C20,65 2,48 2,28 C2,12 14,2 28,2 C38,2 46,8 50,16 C54,8 62,2 72,2 C86,2 98,12 98,28 C98,48 80,65 50,88 Z"
                                />
                            </g>
                            <g clipPath={`url(#${ids.discClip})`}>
                                <rect
                                    x="-500"
                                    y="-100"
                                    width="220"
                                    height="1400"
                                    fill={`url(#${ids.shineGrad})`}
                                    transform={`rotate(18 ${CX} ${CY})`}
                                    opacity={0.85}
                                />
                                <circle
                                    ref={glareRef}
                                    cx="380"
                                    cy="300"
                                    r="430"
                                    fill={`url(#${ids.glareGrad})`}
                                    opacity={0}
                                />
                            </g>
                        </g>
                    </g>
                </svg>
            </div>
        </div>
    );
}