import { Link, usePage } from '@inertiajs/react';
import { ArrowRightIcon } from '@/components/home-v2/icons';
import { countdownLabel, useClinicToday } from '@/components/home-v3/visits';
import { phoneHref, visitTimeLabel, type SharedProps, type SpecialistVisitItem } from '@/types';

const MAX_ROWS = 6;

const shortDate = (visit: SpecialistVisitItem) => `${Number(visit.day)}. ${visit.month.toLowerCase()}.`;

export default function VisitsTableV3({ visits }: { visits: SpecialistVisitItem[] }) {
    const { settings } = usePage<SharedProps>().props;
    const today = useClinicToday();
    const call = phoneHref(settings.phonePrimary);

    return (
        <div>
            <div className="flex items-end justify-between gap-4">
                <h2 className="font-display text-[1.45rem] font-bold tracking-[-0.02em] text-ink sm:text-[1.8rem]">
                    Dolasci specijalista
                </h2>
                <Link
                    href="/novosti"
                    className="inline-flex shrink-0 items-center gap-2 text-[0.88rem] font-semibold text-teal-700 transition-colors hover:text-teal-900"
                >
                    Sve najave
                    <ArrowRightIcon className="h-2 w-4 shrink-0" />
                </Link>
            </div>

            {visits.length > 0 ? (
                <ul className="mt-4 border-y border-ink/10">
                    {visits.slice(0, MAX_ROWS).map((visit) => {
                        const countdown = countdownLabel(visit.date, today);
                        const soon = countdown === 'Danas' || countdown === 'Sutra';

                        return (
                            <li
                                key={`${visit.doctorName}-${visit.date}`}
                                className="grid grid-cols-[4.75rem_minmax(0,1fr)_auto] items-center gap-x-3 border-b border-ink/10 py-2.5 last:border-b-0 sm:grid-cols-[10rem_minmax(0,1.15fr)_minmax(0,1fr)_7rem_auto] sm:gap-x-8"
                            >
                                <time dateTime={visit.date} className="flex flex-col text-[0.92rem] font-semibold tabular-nums text-teal-700 sm:flex-row sm:items-center sm:gap-2 sm:whitespace-nowrap sm:text-[0.98rem]">
                                    {shortDate(visit)}
                                    {soon && (
                                        <span className="w-fit rounded-full bg-crimson/10 px-1.5 py-px text-[0.66rem] font-semibold text-crimson">
                                            {countdown}
                                        </span>
                                    )}
                                </time>

                                <div className="min-w-0 sm:contents">
                                    <p className="truncate font-display text-[0.98rem] font-semibold text-ink sm:text-[1.02rem]">
                                        {visit.specialty ?? 'Specijalista'}
                                    </p>
                                    <p className="truncate text-[0.82rem] text-ink-soft sm:text-[0.92rem]">
                                        {visit.doctorName}
                                    </p>
                                    <p className="text-[0.8rem] tabular-nums text-ink-faint sm:whitespace-nowrap sm:text-[0.92rem] sm:text-ink-soft">
                                        {visitTimeLabel(visit.startTime, visit.endTime)}
                                    </p>
                                </div>

                                <a
                                    href={call}
                                    className="inline-flex items-center gap-1.5 text-[0.85rem] font-semibold text-teal-700 transition-colors hover:text-teal-900"
                                >
                                    Zakažite
                                    <ArrowRightIcon className="h-2 w-3.5 shrink-0" />
                                </a>
                            </li>
                        );
                    })}
                </ul>
            ) : (
                <div className="mt-4 flex flex-col gap-2 border-y border-ink/10 py-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-[0.92rem] text-ink-soft">
                        Trenutno nema najavljenih termina — nove dolaske objavljujemo u novostima.
                    </p>
                    <a
                        href={call}
                        className="inline-flex shrink-0 items-center gap-1.5 text-[0.88rem] font-semibold text-teal-700 hover:text-teal-900"
                    >
                        Pitajte za termin
                        <ArrowRightIcon className="h-2 w-3.5 shrink-0" />
                    </a>
                </div>
            )}
        </div>
    );
}
