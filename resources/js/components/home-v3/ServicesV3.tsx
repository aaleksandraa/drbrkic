import { Link } from '@inertiajs/react';
import Reveal from '@/components/Reveal';
import { ArrowRightIcon, ClockOutlineIcon } from '@/components/home-v2/icons';
import type { HomeService } from '@/types';

export default function ServicesV3({ services }: { services: HomeService[] }) {
    if (services.length === 0) return null;

    return (
        <section id="usluge" aria-labelledby="v3-usluge" className="bg-white py-14 lg:py-20">
            <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
                <Reveal className="flex flex-wrap items-end justify-between gap-4">
                    <h2
                        id="v3-usluge"
                        className="font-display text-[1.85rem] font-bold tracking-[-0.025em] text-ink sm:text-[2.4rem]"
                    >
                        Najtraženije usluge
                    </h2>
                    <Link
                        href="/cjenovnik"
                        className="inline-flex items-center gap-2 text-[0.9rem] font-semibold text-teal-700 hover:text-teal-900"
                    >
                        Cjenovnik
                        <ArrowRightIcon className="h-2.5 w-5 shrink-0" />
                    </Link>
                </Reveal>

                <Reveal className="mt-8 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
                    {services.slice(0, 9).map((service, index) => (
                        <Link
                            key={service.slug}
                            href={`/usluge/${service.slug}`}
                            className={`group ${index >= 6 ? 'hidden sm:flex' : 'flex'} flex-col rounded-[1.5rem] border border-ink/10 bg-paper p-5 transition-all hover:-translate-y-0.5 hover:border-teal-600/40 hover:bg-white hover:shadow-[0_18px_40px_-26px_rgb(13_61_54/0.55)] sm:p-6`}
                        >
                            {service.department && (
                                <span className="mb-2 text-[0.78rem] font-semibold text-teal-700">{service.department.name}</span>
                            )}
                            <span className="font-display text-[1.2rem] font-semibold leading-snug text-ink transition-colors group-hover:text-teal-800">
                                {service.name}
                            </span>
                            {service.summary && (
                                <span className="mt-2 line-clamp-2 text-[0.9rem] leading-relaxed text-ink-soft">{service.summary}</span>
                            )}
                            <span className="mt-auto flex items-center justify-between gap-3 pt-5">
                                {service.duration ? (
                                    <span className="flex items-center gap-1.5 text-[0.82rem] text-ink-faint">
                                        <ClockOutlineIcon className="size-[1.1em] shrink-0" />
                                        {service.duration}
                                    </span>
                                ) : (
                                    <span />
                                )}
                                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700 transition-colors group-hover:bg-teal-600 group-hover:text-white">
                                    <ArrowRightIcon className="h-2 w-4" />
                                </span>
                            </span>
                        </Link>
                    ))}
                </Reveal>
            </div>
        </section>
    );
}
