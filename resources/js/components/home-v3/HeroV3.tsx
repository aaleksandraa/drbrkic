import { Link, usePage } from '@inertiajs/react';
import ClinicImage from '@/components/ClinicImage';
import {
    ArrowRightIcon,
    CalendarIcon,
    ClockOutlineIcon,
    PhoneOutlineIcon,
    PinOutlineIcon,
} from '@/components/home-v2/icons';
import { useOpenStatus } from '@/components/home-v3/useOpenStatus';
import VisitsTickerV3 from '@/components/home-v3/VisitsTickerV3';
import { mapsNavHref, phoneHref, type SharedProps, type SpecialistVisitItem } from '@/types';

const QUICK_LINKS = [
    { label: 'MR, CT, RTG i ultrazvuk', href: '/odjeljenja/radiologija' },
    { label: 'Laboratorija', href: '/usluge/laboratorijske-analize' },
    { label: 'Specijalistički pregledi', href: '/odjeljenja/specijalisticki-pregledi' },
    { label: 'Fizijatrija', href: '/odjeljenja/fizijatrija' },
    { label: 'Limfna drenaža', href: '/usluge/limfna-drenaza' },
    { label: 'Medicina rada', href: '/odjeljenja/medicina-rada' },
    { label: 'Sistematski pregledi', href: '/usluge/sistematski-pregledi' },
];

function StatusDot({ isOpen }: { isOpen: boolean }) {
    return (
        <span className="relative flex size-2.5 shrink-0">
            {isOpen && <span className="absolute inset-0 rounded-full bg-teal-400 motion-safe:animate-ping" />}
            <span className={`relative size-2.5 rounded-full ${isOpen ? 'bg-teal-400' : 'bg-amber-400'}`} />
        </span>
    );
}

export default function HeroV3({ visits }: { visits: SpecialistVisitItem[] }) {
    const { settings } = usePage<SharedProps>().props;
    const status = useOpenStatus(settings.hoursWeekdays, settings.hoursSaturday);

    return (
        <section aria-labelledby="v3-naslov" className="relative isolate overflow-hidden bg-mineral">
            <div
                aria-hidden="true"
                className="absolute -left-40 -top-40 -z-10 size-[34rem] rounded-full bg-teal-200/50 blur-3xl"
            />
            <div
                aria-hidden="true"
                className="absolute -bottom-48 right-0 -z-10 size-[30rem] rounded-full bg-teal-100/80 blur-3xl"
            />

            <div className="mx-auto grid max-w-[1360px] grid-cols-[minmax(0,1fr)] gap-8 px-4 pb-10 pt-8 sm:px-6 sm:pb-14 sm:pt-12 lg:grid-cols-12 lg:gap-10 lg:px-10 lg:pb-20 lg:pt-16">
                <div className="flex flex-col justify-center lg:col-span-6">
                    <p
                        className="hero-rise inline-flex w-fit items-center gap-2 rounded-full border border-ink/10 bg-white/80 px-3.5 py-1.5 text-[0.8rem] font-medium text-ink-soft backdrop-blur"
                        style={{ '--rise-delay': '0ms' } as React.CSSProperties}
                    >
                        <span className="size-2 shrink-0 rounded-full bg-crimson" />
                        Specijalistički centar Dr Brkić · Doboj
                    </p>

                    <h1
                        id="v3-naslov"
                        className="hero-rise mt-5 font-display text-[2.15rem] font-bold leading-[1.05] tracking-[-0.035em] text-ink sm:text-[3.1rem] xl:text-[3.85rem]"
                        style={{ '--rise-delay': '60ms' } as React.CSSProperties}
                    >
                        Pregledi i dijagnostika,{' '}
                        <span className="text-teal-600">bez lutanja</span> po gradu.
                    </h1>

                    <p
                        className="hero-rise mt-5 max-w-xl text-[1rem] leading-relaxed text-ink-soft sm:text-[1.1rem]"
                        style={{ '--rise-delay': '120ms' } as React.CSSProperties}
                    >
                        Radiologija i ultrazvuk, laboratorija, porodična medicina, medicina rada, fizijatrija i
                        specijalisti — sve na jednoj adresi u Doboju, već 20 godina.
                    </p>

                    <div
                        className="hero-rise mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
                        style={{ '--rise-delay': '180ms' } as React.CSSProperties}
                    >
                        <Link
                            href="/kontakt"
                            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-ink px-6 py-3.5 text-[0.95rem] font-semibold text-white shadow-[0_12px_30px_-12px_rgb(20_28_30/0.6)] transition-colors hover:bg-teal-900"
                        >
                            <CalendarIcon className="size-[1.15em] shrink-0" />
                            Zakažite pregled
                        </Link>
                        <a
                            href={phoneHref(settings.phonePrimary)}
                            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-ink/15 bg-white px-6 py-3.5 text-[0.95rem] font-semibold text-ink transition-colors hover:border-teal-600 hover:text-teal-800"
                        >
                            <PhoneOutlineIcon className="size-[1.15em] shrink-0" />
                            <span className="tabular-nums">{settings.phonePrimary}</span>
                        </a>
                    </div>

                    <div className="hero-rise mt-7 sm:mt-9" style={{ '--rise-delay': '240ms' } as React.CSSProperties}>
                        <p className="text-[0.82rem] font-semibold text-ink">Šta vam treba?</p>
                        <ul className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
                            {QUICK_LINKS.map((item) => (
                                <li key={item.href} className="shrink-0">
                                    <Link
                                        href={item.href}
                                        className="inline-flex items-center whitespace-nowrap rounded-full border border-teal-600/20 bg-white px-3.5 py-2 text-[0.85rem] font-medium text-teal-900 transition-colors hover:border-teal-600 hover:bg-teal-600 hover:text-white"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="hero-rise min-w-0 lg:order-last lg:col-span-12" style={{ '--rise-delay': '280ms' } as React.CSSProperties}>
                    <VisitsTickerV3 visits={visits} />
                </div>

                <div
                    className="hero-rise grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-6"
                    style={{ '--rise-delay': '200ms' } as React.CSSProperties}
                >
                    <div className="relative order-last col-span-2 overflow-hidden rounded-[1.75rem] bg-teal-950 lg:order-none">
                        <ClinicImage
                            crop="fasada"
                            priority
                            className="aspect-[16/10] size-full object-cover sm:aspect-[16/9] lg:aspect-[16/10]"
                            sizes="(min-width: 1024px) 50vw, 100vw"
                        />
                        <div className="absolute bottom-3 left-3 flex items-baseline gap-2 rounded-2xl bg-white/90 px-4 py-2.5 backdrop-blur sm:bottom-4 sm:left-4">
                            <span className="font-display text-[1.6rem] font-bold leading-none text-teal-700 sm:text-[2rem]">
                                20
                            </span>
                            <span className="text-[0.82rem] font-semibold leading-tight text-ink">
                                godina uz vas
                                <span className="block text-[0.72rem] font-normal tabular-nums text-ink-faint">2006 — 2026</span>
                            </span>
                        </div>
                    </div>

                    <div className="flex flex-col justify-between gap-4 rounded-[1.5rem] bg-teal-700 p-4 text-white sm:p-5">
                        <p className="flex items-center gap-2 text-[0.8rem] font-medium text-teal-100">
                            <ClockOutlineIcon className="size-[1.1em] shrink-0" />
                            Radno vrijeme
                        </p>
                        <div>
                            {status && (
                                <p className="mb-2 flex items-center gap-2 text-[0.85rem] font-semibold">
                                    <StatusDot isOpen={status.isOpen} />
                                    {status.label}
                                </p>
                            )}
                            <p className="text-[0.92rem] font-semibold leading-snug sm:text-[1rem]">{settings.hoursWeekdays}</p>
                            <p className="mt-0.5 text-[0.82rem] text-teal-100">{settings.hoursSaturday}</p>
                        </div>
                    </div>

                    <div className="flex flex-col justify-between gap-4 rounded-[1.5rem] bg-ink p-4 text-white sm:p-5">
                        <p className="flex items-center gap-2 text-[0.8rem] font-medium text-white/60">
                            <PhoneOutlineIcon className="size-[1.1em] shrink-0" />
                            Pozovite nas
                        </p>
                        <div className="space-y-1">
                            <a
                                href={phoneHref(settings.phonePrimary)}
                                className="block text-[1rem] font-semibold tabular-nums transition-colors hover:text-teal-300 sm:text-[1.15rem]"
                            >
                                {settings.phonePrimary}
                            </a>
                            <a
                                href={phoneHref(settings.phoneSecondary)}
                                className="block text-[1rem] font-semibold tabular-nums text-white/80 transition-colors hover:text-teal-300 sm:text-[1.15rem]"
                            >
                                {settings.phoneSecondary}
                            </a>
                        </div>
                    </div>

                    <a
                        href={mapsNavHref(settings.address, settings.city || 'Doboj')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group col-span-2 flex items-center justify-between gap-4 rounded-[1.5rem] border border-ink/10 bg-white p-4 transition-colors hover:border-teal-600 sm:p-5"
                    >
                        <span className="flex items-center gap-3">
                            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                                <PinOutlineIcon className="size-5" />
                            </span>
                            <span>
                                <span className="block text-[0.95rem] font-semibold text-ink">
                                    {settings.address.trim()}, {settings.city || 'Doboj'}
                                </span>
                                <span className="block text-[0.82rem] text-ink-soft">Besplatan parking ispred ustanove</span>
                            </span>
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-2 text-[0.85rem] font-semibold text-teal-700">
                            <span className="hidden sm:inline">Navigacija</span>
                            <ArrowRightIcon className="h-2.5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
                        </span>
                    </a>
                </div>
            </div>
        </section>
    );
}
