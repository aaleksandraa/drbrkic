import { Link } from '@inertiajs/react';
import { ArrowRightIcon, CalendarIcon } from '@/components/home-v2/icons';
import VisitsTableV3 from '@/components/home-v3/VisitsTableV3';
import AnniversaryBadge from '@/components/home/AnniversaryBadge';
import type { HomeNewsArticle, SpecialistVisitItem } from '@/types';

interface HeroV3Props {
    visits: SpecialistVisitItem[];
    news: HomeNewsArticle[];
}

export default function HeroV3({ visits, news }: HeroV3Props) {
    const article = news.find((item) => item.isFeatured) ?? news[0];

    return (
        <section aria-labelledby="v3-naslov" className="bg-white">
            <div className="relative isolate overflow-x-clip lg:flex lg:min-h-[34rem] lg:items-center lg:overflow-visible xl:min-h-[38rem]">
                <div className="relative lg:absolute lg:inset-y-0 lg:right-0 lg:-z-20 lg:w-[72%]">
                    <picture className="pointer-events-none block w-full lg:absolute lg:inset-0">
                        <source
                            type="image/webp"
                            srcSet="/images/klinika/zu-dr-brkic-panorama-768.webp 768w, /images/klinika/zu-dr-brkic-panorama-1280.webp 1280w"
                            sizes="(min-width: 1024px) 72vw, 100vw"
                        />
                        <img
                            src="/images/klinika/zu-dr-brkic-panorama-1280.jpg"
                            srcSet="/images/klinika/zu-dr-brkic-panorama-768.jpg 768w, /images/klinika/zu-dr-brkic-panorama-1280.jpg 1280w"
                            sizes="(min-width: 1024px) 72vw, 100vw"
                            width={1280}
                            height={720}
                            alt="Objekat ZU Dr Brkić u Doboju — specijalistička ordinacija i apoteka"
                            fetchPriority="high"
                            className="aspect-[16/10] w-full object-cover object-[65%_center] [mask-image:linear-gradient(to_bottom,black_72%,transparent)] lg:aspect-auto lg:h-full lg:object-[center_60%] lg:[mask-image:none]"
                        />
                    </picture>
                    <div
                        className="pointer-events-none absolute inset-0 z-10 lg:hidden"
                        aria-hidden="true"
                    >
                        <div className="absolute left-[5%] top-[13%] w-[38%] max-w-[6.5rem] sm:max-w-[7rem]">
                            <AnniversaryBadge
                                size="sm"
                                className="pointer-events-auto drop-shadow-[0_10px_28px_rgba(8,33,30,0.5)]"
                            />
                        </div>
                    </div>
                </div>
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 -z-10 hidden w-[62%] bg-[linear-gradient(to_right,white_58%,transparent)] lg:block"
                />

                <div className="relative z-10 mx-auto w-full max-w-[1360px] px-4 pb-8 pt-2 sm:px-6 lg:px-10 lg:py-14">
                    <p
                        className="hero-rise text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-teal-700 sm:text-[0.8rem]"
                        style={{ '--rise-delay': '0ms' } as React.CSSProperties}
                    >
                        Specijalistički centar Dr Brkić
                    </p>
                    <h1
                        id="v3-naslov"
                        className="hero-rise mt-3 font-display text-[1.9rem] font-bold leading-[1.1] tracking-[-0.03em] text-ink sm:text-[2.6rem] lg:max-w-[36rem] lg:text-[2.15rem] lg:leading-[1.14] xl:max-w-[38rem] xl:text-[2.45rem] 2xl:text-[2.85rem]"
                        style={{ '--rise-delay': '60ms' } as React.CSSProperties}
                    >
                        Specijalistički pregledi i
                        <br className="lg:hidden" />
                        <span className="lg:whitespace-nowrap"> dijagnostika u Doboju</span>
                    </h1>
                    <p
                        className="hero-rise mt-4 max-w-xl text-[0.98rem] leading-relaxed text-ink-soft sm:text-[1.05rem] lg:mt-3 lg:max-w-[36rem] lg:leading-[1.55] xl:max-w-[38rem]"
                        style={{ '--rise-delay': '120ms' } as React.CSSProperties}
                    >
                        Radiologija i ultrazvuk, laboratorijske analize, porodična medicina,
                        <br className="hidden lg:block" />
                        medicina rada, fizijatrija i specijalisti.
                        <br className="hidden lg:block" />
                        Sve na jednoj adresi u Doboju, već 20 godina.
                    </p>
                    <div
                        className="hero-rise mt-6 flex flex-wrap items-center gap-x-6 gap-y-3"
                        style={{ '--rise-delay': '180ms' } as React.CSSProperties}
                    >
                        <Link
                            href="/kontakt"
                            className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-5 py-3 text-[0.92rem] font-semibold text-white transition-colors hover:bg-teal-800"
                        >
                            <CalendarIcon className="size-[1.1em] shrink-0" />
                            Zakažite pregled
                        </Link>
                        <a
                            href="#usluge"
                            className="inline-flex items-center gap-2 text-[0.92rem] font-semibold text-teal-700 transition-colors hover:text-teal-900"
                        >
                            Naše usluge
                            <ArrowRightIcon className="h-2.5 w-5 shrink-0" />
                        </a>
                    </div>
                </div>

                <div
                    className="pointer-events-none absolute left-[49%] top-1/2 z-40 hidden w-[min(28vw,13rem)] -translate-x-1/2 -translate-y-1/2 lg:block xl:left-[51%] 2xl:left-[52%]"
                    aria-hidden="true"
                >
                    <AnniversaryBadge
                        size="hero"
                        className="pointer-events-auto drop-shadow-[0_12px_36px_rgba(8,33,30,0.55)]"
                    />
                </div>
            </div>

            {article && (
                <div className="relative z-20 bg-teal-800">
                    <Link
                        href={`/novosti/${article.slug}`}
                        className="group mx-auto flex max-w-[1360px] items-center gap-3 px-4 py-3.5 sm:gap-4 sm:px-6 sm:py-4 lg:px-10"
                    >
                        <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-3 py-1 text-[0.72rem] font-bold uppercase tracking-[0.1em] text-teal-800 sm:text-[0.75rem]">
                            <span aria-hidden="true" className="size-1.5 animate-pulse rounded-full bg-teal-500" />
                            Novosti
                        </span>
                        {article.publishedAt && (
                            <span className="hidden shrink-0 text-[0.88rem] tabular-nums text-teal-100/70 md:inline">
                                {article.publishedAt}
                            </span>
                        )}
                        <span className="line-clamp-2 min-w-0 flex-1 font-display text-[0.98rem] font-semibold leading-snug text-white sm:truncate sm:text-[1.1rem]">
                            {article.title}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-2 text-[0.9rem] font-semibold text-teal-100 transition-colors group-hover:text-white">
                            <span className="hidden sm:inline">Pročitajte</span>
                            <ArrowRightIcon className="h-2.5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
                        </span>
                    </Link>
                </div>
            )}

            <div className="mx-auto max-w-[1360px] px-4 pb-10 pt-7 sm:px-6 lg:px-10 lg:pb-14 lg:pt-9">
                <VisitsTableV3 visits={visits} />
            </div>
        </section>
    );
}
