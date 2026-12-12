import { Link, usePage } from '@inertiajs/react';
import Reveal from '@/components/Reveal';
import {
    ArrowRightIcon,
    ClockOutlineIcon,
    MailOutlineIcon,
    PhoneOutlineIcon,
    PinOutlineIcon,
} from '@/components/home-v2/icons';
import { mapsNavHref, phoneHref, type SharedProps } from '@/types';

const ARRIVAL = ['Besplatan parking ispred ustanove', '5 minuta od centra Doboja', 'Pristupačno za osobe sa invaliditetom'];

export default function ContactV3() {
    const { settings } = usePage<SharedProps>().props;
    const city = settings.city || 'Doboj';

    return (
        <section aria-labelledby="v3-kontakt" className="bg-white py-14 lg:py-20">
            <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
                <Reveal className="relative isolate overflow-hidden rounded-[2rem] bg-teal-900 px-5 py-10 text-white sm:px-10 sm:py-14 lg:px-14">
                    <div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 size-[26rem] rounded-full bg-teal-500/30 blur-3xl" />

                    <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
                        <div>
                            <h2 id="v3-kontakt" className="font-display text-[2rem] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[2.8rem]">
                                Zakažite pregled danas.
                            </h2>
                            <p className="mt-4 max-w-md text-[1rem] leading-relaxed text-white/75">
                                Pozovite nas ili pošaljite upit — dogovorićemo termin koji vam odgovara.
                            </p>
                            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                                <a
                                    href={phoneHref(settings.phonePrimary)}
                                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-[0.95rem] font-semibold text-ink transition-colors hover:bg-teal-100"
                                >
                                    <PhoneOutlineIcon className="size-[1.15em] shrink-0" />
                                    <span className="tabular-nums">{settings.phonePrimary}</span>
                                </a>
                                <Link
                                    href="/kontakt"
                                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/30 px-6 py-3.5 text-[0.95rem] font-semibold text-white transition-colors hover:bg-white/10"
                                >
                                    Pošaljite upit
                                    <ArrowRightIcon className="h-2.5 w-5 shrink-0" />
                                </Link>
                            </div>
                        </div>

                        <dl className="grid gap-3 sm:grid-cols-2">
                            <div className="rounded-[1.25rem] bg-white/8 p-5">
                                <dt className="flex items-center gap-2 text-[0.8rem] font-medium text-teal-200">
                                    <PhoneOutlineIcon className="size-[1.1em] shrink-0" />
                                    Telefoni
                                </dt>
                                <dd className="mt-2 space-y-0.5 text-[1.02rem] font-semibold tabular-nums">
                                    <a href={phoneHref(settings.phonePrimary)} className="block hover:text-teal-200">
                                        {settings.phonePrimary}
                                    </a>
                                    <a href={phoneHref(settings.phoneSecondary)} className="block hover:text-teal-200">
                                        {settings.phoneSecondary}
                                    </a>
                                </dd>
                            </div>

                            <div className="rounded-[1.25rem] bg-white/8 p-5">
                                <dt className="flex items-center gap-2 text-[0.8rem] font-medium text-teal-200">
                                    <ClockOutlineIcon className="size-[1.1em] shrink-0" />
                                    Radno vrijeme
                                </dt>
                                <dd className="mt-2 text-[0.95rem] font-semibold leading-snug">
                                    {settings.hoursWeekdays}
                                    <span className="mt-0.5 block font-normal text-white/70">{settings.hoursSaturday}</span>
                                </dd>
                            </div>

                            <div className="rounded-[1.25rem] bg-white/8 p-5">
                                <dt className="flex items-center gap-2 text-[0.8rem] font-medium text-teal-200">
                                    <PinOutlineIcon className="size-[1.1em] shrink-0" />
                                    Adresa
                                </dt>
                                <dd className="mt-2 text-[0.95rem] font-semibold leading-snug">
                                    <a
                                        href={mapsNavHref(settings.address, city)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="hover:text-teal-200"
                                    >
                                        {settings.address.trim()}, {city}
                                    </a>
                                </dd>
                            </div>

                            <div className="rounded-[1.25rem] bg-white/8 p-5">
                                <dt className="flex items-center gap-2 text-[0.8rem] font-medium text-teal-200">
                                    <MailOutlineIcon className="size-[1.1em] shrink-0" />
                                    E-mail
                                </dt>
                                <dd className="mt-2 break-all text-[0.95rem] font-semibold">
                                    <a href={`mailto:${settings.email}`} className="hover:text-teal-200">
                                        {settings.email}
                                    </a>
                                </dd>
                            </div>

                            <div className="rounded-[1.25rem] bg-white/8 p-5 sm:col-span-2">
                                <dt className="sr-only">Dolazak</dt>
                                <dd>
                                    <ul className="flex flex-col gap-2 text-[0.9rem] text-white/80 sm:flex-row sm:flex-wrap sm:gap-x-6">
                                        {ARRIVAL.map((item) => (
                                            <li key={item} className="flex items-center gap-2">
                                                <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-teal-300" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </dd>
                            </div>
                        </dl>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
