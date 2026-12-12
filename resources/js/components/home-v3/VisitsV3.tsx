import { Link, usePage } from '@inertiajs/react';
import Reveal from '@/components/Reveal';
import { ArrowRightIcon, CalendarIcon, ClockOutlineIcon, PhoneOutlineIcon } from '@/components/home-v2/icons';
import { countdownLabel, googleCalendarHref, useClinicToday, visitsWord, weekdayName } from '@/components/home-v3/visits';
import { phoneHref, type SharedProps, type SpecialistVisitItem } from '@/types';

interface VisitActionsProps {
    visit: SpecialistVisitItem;
    phone: string;
    location: string;
    dark?: boolean;
}

function VisitActions({ visit, phone, location, dark = false }: VisitActionsProps) {
    const calendar = googleCalendarHref(visit, location);
    const secondary = dark
        ? 'border-white/20 text-white hover:bg-white/10'
        : 'border-ink/12 text-ink hover:border-teal-600 hover:text-teal-800';

    return (
        <div className="flex flex-wrap gap-2">
            <a
                href={phoneHref(phone)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-[0.85rem] font-semibold transition-colors ${
                    dark ? 'bg-teal-400 text-ink hover:bg-teal-300' : 'bg-teal-600 text-white hover:bg-teal-700'
                }`}
            >
                <PhoneOutlineIcon className="size-[1.1em] shrink-0" />
                Zakažite
            </a>
            {calendar && (
                <a
                    href={calendar}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-[0.85rem] font-semibold transition-colors ${secondary}`}
                >
                    <CalendarIcon className="size-[1.1em] shrink-0" />
                    <span className="sm:hidden">Kalendar</span>
                    <span className="hidden sm:inline">Dodaj u kalendar</span>
                </a>
            )}
            {visit.href && (
                <Link
                    href={visit.href}
                    className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-[0.85rem] font-semibold transition-colors ${secondary}`}
                >
                    Detalji
                    <ArrowRightIcon className="h-2 w-4 shrink-0" />
                </Link>
            )}
        </div>
    );
}

function NextVisit({ visit, today, phone, location }: { visit: SpecialistVisitItem; today: string | null; phone: string; location: string }) {
    const countdown = countdownLabel(visit.date, today);
    const weekday = weekdayName(visit.date);

    return (
        <article className="relative isolate overflow-hidden rounded-[1.75rem] bg-teal-900 p-5 text-white sm:p-7">
            <div aria-hidden="true" className="absolute -right-20 -top-20 -z-10 size-72 rounded-full bg-teal-400/25 blur-3xl" />

            <p className="flex items-center gap-2 text-[0.8rem] font-semibold text-teal-200">
                <span className="size-2 shrink-0 rounded-full bg-crimson" />
                Sljedeći dolazak
                {countdown && <span className="rounded-full bg-white/12 px-2.5 py-0.5 text-white">{countdown}</span>}
            </p>

            <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7">
                <time
                    dateTime={visit.date}
                    className="flex w-fit items-baseline gap-2 rounded-2xl bg-white px-5 py-3 text-ink sm:flex-col sm:items-center sm:gap-0 sm:px-6 sm:py-4"
                >
                    <span className="font-display text-[2.6rem] font-bold leading-none tabular-nums sm:text-[3.4rem]">{visit.day}</span>
                    <span className="text-[0.85rem] font-semibold tracking-wide text-teal-700">{visit.month}</span>
                </time>

                <div className="min-w-0">
                    {visit.specialty && <p className="text-[0.9rem] font-semibold text-teal-200">{visit.specialty}</p>}
                    <h3 className="mt-0.5 font-display text-[1.6rem] font-bold leading-tight tracking-[-0.02em] sm:text-[2rem]">
                        {visit.doctorName ?? 'Specijalista'}
                    </h3>
                    <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.92rem] text-white/75">
                        {weekday && <span>{weekday}</span>}
                        {visit.startTime && visit.endTime && (
                            <span className="flex items-center gap-1.5 tabular-nums">
                                <ClockOutlineIcon className="size-[1.05em] shrink-0" />
                                {visit.startTime} – {visit.endTime}
                            </span>
                        )}
                        {visit.department && <span>{visit.department.name}</span>}
                    </p>
                    {visit.note && (
                        <p className="mt-3 w-fit rounded-lg bg-crimson/20 px-3 py-1.5 text-[0.85rem] font-medium text-white">{visit.note}</p>
                    )}
                </div>
            </div>

            <div className="mt-6">
                <VisitActions visit={visit} phone={phone} location={location} dark />
            </div>
        </article>
    );
}

function TimelineItem({ visit, today, phone, location }: { visit: SpecialistVisitItem; today: string | null; phone: string; location: string }) {
    const countdown = countdownLabel(visit.date, today);
    const weekday = weekdayName(visit.date);

    return (
        <li className="relative grid grid-cols-[3.25rem_minmax(0,1fr)] gap-3 sm:grid-cols-[4.5rem_minmax(0,1fr)] sm:gap-6">
            <time dateTime={visit.date} className="relative z-10 flex flex-col items-center self-start rounded-2xl bg-white py-2.5 ring-1 ring-ink/10">
                <span className="font-display text-[1.6rem] font-bold leading-none tabular-nums text-ink">{visit.day}</span>
                <span className="mt-1 text-[0.68rem] font-semibold tracking-wide text-teal-700">{visit.month}</span>
            </time>

            <div className="rounded-[1.5rem] border border-ink/10 bg-white p-4 sm:p-5">
                <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                    <div className="min-w-0">
                        <p className="flex flex-wrap items-center gap-2 text-[0.8rem] font-semibold text-teal-700">
                            {visit.specialty ?? 'Specijalista'}
                            {countdown && (
                                <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[0.7rem] text-teal-800">{countdown}</span>
                            )}
                        </p>
                        <h3 className="mt-1 font-display text-[1.15rem] font-semibold leading-snug text-ink">
                            {visit.doctorName ?? 'Specijalista'}
                        </h3>
                    </div>
                    <p className="flex flex-wrap items-center gap-x-2 text-[0.85rem] text-ink-soft sm:block sm:text-right">
                        {weekday}
                        {visit.startTime && visit.endTime && (
                            <span className="font-semibold tabular-nums text-ink sm:block">
                                {visit.startTime} – {visit.endTime}
                            </span>
                        )}
                    </p>
                </div>
                {visit.note && <p className="mt-2 text-[0.85rem] font-medium text-crimson">{visit.note}</p>}
                <div className="mt-4">
                    <VisitActions visit={visit} phone={phone} location={location} />
                </div>
            </div>
        </li>
    );
}

export default function VisitsV3({ visits }: { visits: SpecialistVisitItem[] }) {
    const { settings } = usePage<SharedProps>().props;
    const today = useClinicToday();
    const location = `ZU Dr Brkić, ${settings.address.trim()}, ${settings.city || 'Doboj'}`;
    const [next, ...rest] = visits;

    return (
        <section id="dolasci" aria-labelledby="v3-dolasci" className="scroll-mt-24 bg-white py-14 lg:py-20">
            <div className="mx-auto grid max-w-[1360px] gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-14 lg:px-10">
                <Reveal className="lg:sticky lg:top-28 lg:self-start">
                    <p className="flex items-center gap-2 text-[0.85rem] font-semibold text-teal-700">
                        <CalendarIcon className="size-[1.1em] shrink-0" />
                        Raspored
                    </p>
                    <h2
                        id="v3-dolasci"
                        className="mt-2 font-display text-[1.85rem] font-bold tracking-[-0.025em] text-ink sm:text-[2.4rem]"
                    >
                        Dolasci specijalista
                    </h2>
                    <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-soft">
                        Gostujući specijalisti primaju pacijente prema objavljenom rasporedu. Termin zakazujete pozivom
                        na recepciju.
                    </p>

                    <div className="mt-6 rounded-[1.5rem] bg-mineral p-5">
                        <p className="text-[0.8rem] font-medium text-ink-faint">Zakazivanje termina</p>
                        <a
                            href={phoneHref(settings.phonePrimary)}
                            className="mt-1 flex items-center gap-2.5 font-display text-[1.6rem] font-bold tabular-nums text-ink transition-colors hover:text-teal-700"
                        >
                            <PhoneOutlineIcon className="size-[0.85em] shrink-0 text-teal-600" />
                            {settings.phonePrimary}
                        </a>
                        <a
                            href={phoneHref(settings.phoneSecondary)}
                            className="mt-0.5 block pl-[calc(0.85em+0.625rem)] text-[1rem] font-semibold tabular-nums text-ink-soft transition-colors hover:text-teal-700"
                        >
                            {settings.phoneSecondary}
                        </a>
                        {visits.length > 0 && (
                            <p className="mt-4 border-t border-ink/8 pt-4 text-[0.88rem] text-ink-soft">
                                <span className="font-display text-[1.3rem] font-bold text-ink">{visits.length}</span>{' '}
                                {visitsWord(visits.length)} u narednom periodu
                            </p>
                        )}
                    </div>
                </Reveal>

                {next ? (
                    <Reveal className="space-y-4">
                        <NextVisit visit={next} today={today} phone={settings.phonePrimary} location={location} />

                        {rest.length > 0 && (
                            <ol className="relative space-y-3 pt-2 before:absolute before:bottom-6 before:left-[1.625rem] before:top-6 before:w-px before:bg-ink/12 sm:before:left-9">
                                {rest.map((visit) => (
                                    <TimelineItem
                                        key={`${visit.doctorName}-${visit.date}`}
                                        visit={visit}
                                        today={today}
                                        phone={settings.phonePrimary}
                                        location={location}
                                    />
                                ))}
                            </ol>
                        )}
                    </Reveal>
                ) : (
                    <Reveal className="flex flex-col justify-center rounded-[1.75rem] border border-dashed border-ink/15 bg-mineral p-6 sm:p-10">
                        <p className="font-display text-[1.35rem] font-semibold leading-snug text-ink">
                            Trenutno nema najavljenih termina gostujućih specijalista.
                        </p>
                        <p className="mt-3 max-w-lg text-[0.98rem] leading-relaxed text-ink-soft">
                            Nove termine objavljujemo u novostima, a informacije možete dobiti i pozivom na recepciju.
                        </p>
                        <div className="mt-6 flex flex-wrap gap-3">
                            <a
                                href={phoneHref(settings.phonePrimary)}
                                className="inline-flex items-center gap-2 rounded-2xl bg-teal-600 px-5 py-3 text-[0.9rem] font-semibold text-white transition-colors hover:bg-teal-700"
                            >
                                <PhoneOutlineIcon className="size-[1.1em] shrink-0" />
                                Pozovite recepciju
                            </a>
                            <Link
                                href="/novosti"
                                className="inline-flex items-center gap-2 rounded-2xl border border-ink/15 bg-white px-5 py-3 text-[0.9rem] font-semibold text-ink transition-colors hover:border-teal-600 hover:text-teal-800"
                            >
                                Pratite novosti
                                <ArrowRightIcon className="h-2.5 w-5 shrink-0" />
                            </Link>
                        </div>
                    </Reveal>
                )}
            </div>
        </section>
    );
}
