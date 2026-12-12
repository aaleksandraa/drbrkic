import { usePage } from '@inertiajs/react';
import { ArrowRightIcon, PhoneOutlineIcon } from '@/components/home-v2/icons';
import { countdownLabel, useClinicToday, visitsWord } from '@/components/home-v3/visits';
import { phoneHref, type SharedProps, type SpecialistVisitItem } from '@/types';

export default function VisitsTickerV3({ visits }: { visits: SpecialistVisitItem[] }) {
    const { settings } = usePage<SharedProps>().props;
    const today = useClinicToday();

    return (
        <div className="flex flex-col gap-3 rounded-[1.75rem] bg-ink p-3 text-white sm:p-4 lg:flex-row lg:items-center lg:gap-4">
            <a href="#dolasci" className="flex shrink-0 items-center gap-3 px-2 lg:w-52">
                <span className="relative flex size-2.5 shrink-0">
                    {visits.length > 0 && <span className="absolute inset-0 rounded-full bg-crimson motion-safe:animate-ping" />}
                    <span className={`relative size-2.5 rounded-full ${visits.length > 0 ? 'bg-crimson' : 'bg-white/40'}`} />
                </span>
                <span className="font-display text-[1.05rem] font-semibold leading-tight">
                    Dolasci specijalista
                    {visits.length > 0 && (
                        <span className="block text-[0.78rem] font-normal text-white/55">
                            {visits.length} {visitsWord(visits.length)}
                        </span>
                    )}
                </span>
            </a>

            {visits.length > 0 ? (
                <ul className="-mx-3 flex min-w-0 flex-1 snap-x gap-2 overflow-x-auto px-3 [mask-image:linear-gradient(to_right,black_88%,transparent)] [scrollbar-width:none] sm:-mx-4 sm:px-4 lg:mx-0 lg:px-0 [&::-webkit-scrollbar]:hidden">
                    {visits.map((visit) => {
                        const countdown = countdownLabel(visit.date, today);

                        return (
                            <li key={`${visit.doctorName}-${visit.date}`} className="snap-start">
                                <a
                                    href="#dolasci"
                                    className="flex h-full min-w-[15.5rem] items-center gap-3 rounded-2xl bg-white/8 p-2 pr-4 transition-colors hover:bg-white/14"
                                >
                                    <span className="flex w-12 shrink-0 flex-col items-center rounded-xl bg-white py-1.5 text-ink">
                                        <span className="font-display text-[1.25rem] font-bold leading-none tabular-nums">{visit.day}</span>
                                        <span className="mt-0.5 text-[0.62rem] font-semibold tracking-wide text-teal-700">{visit.month}</span>
                                    </span>
                                    <span className="min-w-0">
                                        <span className="flex items-center gap-2">
                                            <span className="truncate text-[0.9rem] font-semibold">{visit.specialty ?? 'Specijalista'}</span>
                                            {countdown && (
                                                <span className="shrink-0 rounded-full bg-teal-400/20 px-2 py-0.5 text-[0.68rem] font-semibold text-teal-200">
                                                    {countdown}
                                                </span>
                                            )}
                                        </span>
                                        <span className="block truncate text-[0.8rem] text-white/65">
                                            {visit.doctorName}
                                            {visit.startTime && visit.endTime && (
                                                <span className="tabular-nums">
                                                    {' '}
                                                    · {visit.startTime}–{visit.endTime}
                                                </span>
                                            )}
                                        </span>
                                    </span>
                                </a>
                            </li>
                        );
                    })}
                </ul>
            ) : (
                <p className="min-w-0 flex-1 px-2 text-[0.92rem] leading-snug text-white/70">
                    Trenutno nema najavljenih termina — nove dolaske objavljujemo u novostima.
                </p>
            )}

            <div className="flex shrink-0 gap-2 px-1 sm:px-0">
                <a
                    href={phoneHref(settings.phonePrimary)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-teal-500 px-4 py-3 text-[0.88rem] font-semibold text-ink transition-colors hover:bg-teal-400 lg:flex-none"
                >
                    <PhoneOutlineIcon className="size-[1.1em] shrink-0" />
                    Zakažite
                </a>
                <a
                    href="#dolasci"
                    aria-label="Raspored dolazaka specijalista"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 px-4 py-3 text-[0.88rem] font-semibold transition-colors hover:bg-white/10"
                >
                    <span className="hidden sm:inline">Raspored</span>
                    <ArrowRightIcon className="h-2.5 w-5 shrink-0 rotate-90 sm:rotate-0" />
                </a>
            </div>
        </div>
    );
}
