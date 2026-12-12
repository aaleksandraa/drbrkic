import { Link, usePage } from '@inertiajs/react';
import Reveal from '@/components/Reveal';
import { ArrowRightIcon, CalendarIcon, PhoneOutlineIcon } from '@/components/home-v2/icons';
import { phoneHref, type SharedProps, type SpecialistVisitItem } from '@/types';

function VisitCard({ visit }: { visit: SpecialistVisitItem }) {
    const body = (
        <>
            <span className="flex w-16 shrink-0 flex-col items-center justify-center rounded-2xl bg-teal-50 py-3 text-teal-800 transition-colors group-hover:bg-teal-600 group-hover:text-white">
                <span className="font-display text-[1.9rem] font-bold leading-none tabular-nums">{visit.day}</span>
                <span className="mt-1 text-[0.72rem] font-semibold uppercase tracking-wide">{visit.month}</span>
            </span>
            <span className="min-w-0 flex-1">
                {visit.specialty && (
                    <span className="block text-[0.78rem] font-semibold text-teal-700">{visit.specialty}</span>
                )}
                <span className="mt-0.5 block font-display text-[1.08rem] font-semibold leading-snug text-ink">
                    {visit.doctorName ?? 'Specijalista'}
                </span>
                {visit.startTime && visit.endTime && (
                    <span className="mt-1 block text-[0.85rem] tabular-nums text-ink-soft">
                        {visit.startTime} – {visit.endTime}
                    </span>
                )}
                {visit.note && <span className="mt-1 block text-[0.8rem] text-ink-faint">{visit.note}</span>}
            </span>
        </>
    );

    const className =
        'group flex h-full items-center gap-4 rounded-[1.5rem] border border-ink/10 bg-white p-3.5 pr-5 transition-all hover:-translate-y-0.5 hover:border-teal-600/40 hover:shadow-[0_18px_40px_-26px_rgb(13_61_54/0.55)]';

    return visit.href ? (
        <Link href={visit.href} className={className}>
            {body}
        </Link>
    ) : (
        <div className={className}>{body}</div>
    );
}

export default function VisitsV3({ visits }: { visits: SpecialistVisitItem[] }) {
    const { settings } = usePage<SharedProps>().props;

    return (
        <section aria-labelledby="v3-dolasci" className="bg-white py-14 lg:py-20">
            <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
                <Reveal className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <p className="flex items-center gap-2 text-[0.85rem] font-semibold text-teal-700">
                            <CalendarIcon className="size-[1.1em] shrink-0" />
                            Kalendar
                        </p>
                        <h2
                            id="v3-dolasci"
                            className="mt-2 font-display text-[1.85rem] font-bold tracking-[-0.025em] text-ink sm:text-[2.4rem]"
                        >
                            Dolasci specijalista
                        </h2>
                    </div>
                    <a
                        href={phoneHref(settings.phonePrimary)}
                        className="inline-flex items-center gap-2 rounded-2xl bg-teal-50 px-4 py-2.5 text-[0.9rem] font-semibold text-teal-800 transition-colors hover:bg-teal-100"
                    >
                        <PhoneOutlineIcon className="size-[1.1em] shrink-0" />
                        Rezervišite termin
                    </a>
                </Reveal>

                {visits.length > 0 ? (
                    <Reveal className="-mx-4 mt-8 overflow-x-auto px-4 pb-2 sm:mx-0 sm:overflow-visible sm:px-0">
                        <ul className="grid auto-cols-[82%] grid-flow-col gap-3 sm:grid-flow-row sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
                            {visits.map((visit) => (
                                <li key={`${visit.doctorName}-${visit.date ?? visit.day + visit.month}`}>
                                    <VisitCard visit={visit} />
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                ) : (
                    <Reveal className="mt-8 flex flex-col gap-4 rounded-[1.5rem] border border-dashed border-ink/15 bg-mineral p-6 sm:flex-row sm:items-center sm:justify-between">
                        <p className="max-w-xl text-[0.98rem] leading-relaxed text-ink-soft">
                            Trenutno nema najavljenih termina. Nove dolaske specijalista objavljujemo u novostima — ili nas
                            pozovite i pitajte za prvi slobodan termin.
                        </p>
                        <Link
                            href="/novosti"
                            className="inline-flex shrink-0 items-center gap-2 text-[0.9rem] font-semibold text-teal-700 hover:text-teal-900"
                        >
                            Pogledajte novosti
                            <ArrowRightIcon className="h-2.5 w-5 shrink-0" />
                        </Link>
                    </Reveal>
                )}
            </div>
        </section>
    );
}
