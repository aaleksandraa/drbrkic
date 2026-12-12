import { Link } from '@inertiajs/react';
import Reveal from '@/components/Reveal';
import ClinicImage from '@/components/ClinicImage';
import { ArrowRightIcon } from '@/components/home-v2/icons';
import type { HomeNewsArticle } from '@/types';

function Meta({ article, light = false }: { article: HomeNewsArticle; light?: boolean }) {
    return (
        <span className="flex flex-wrap items-center gap-2 text-[0.78rem]">
            <span className={`rounded-full px-2.5 py-0.5 font-semibold ${light ? 'bg-white/20 text-white' : 'bg-teal-50 text-teal-800'}`}>
                {article.category ?? 'Novost'}
            </span>
            {article.publishedAt && (
                <time dateTime={article.publishedAtIso ?? undefined} className={`tabular-nums ${light ? 'text-white/75' : 'text-ink-faint'}`}>
                    {article.publishedAt}
                </time>
            )}
        </span>
    );
}

export default function NewsV3({ news }: { news: HomeNewsArticle[] }) {
    if (news.length === 0) return null;

    const [lead, ...rest] = [...news].sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));

    return (
        <section aria-labelledby="v3-novosti" className="bg-mineral py-14 lg:py-20">
            <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
                <Reveal className="flex flex-wrap items-end justify-between gap-4">
                    <h2
                        id="v3-novosti"
                        className="font-display text-[1.85rem] font-bold tracking-[-0.025em] text-ink sm:text-[2.4rem]"
                    >
                        Novo u centru
                    </h2>
                    <Link
                        href="/novosti"
                        className="inline-flex items-center gap-2 text-[0.9rem] font-semibold text-teal-700 hover:text-teal-900"
                    >
                        Sve novosti
                        <ArrowRightIcon className="h-2.5 w-5 shrink-0" />
                    </Link>
                </Reveal>

                <Reveal className="mt-8 grid gap-4 lg:grid-cols-[1.35fr_1fr]">
                    <Link
                        href={`/novosti/${lead.slug}`}
                        className="group relative isolate flex min-h-[20rem] flex-col justify-end overflow-hidden rounded-[1.75rem] bg-teal-950 p-5 sm:min-h-[26rem] sm:p-8"
                    >
                        <ClinicImage
                            crop={lead.image ?? 'fasada'}
                            decorative
                            className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                            sizes="(min-width: 1024px) 55vw, 100vw"
                        />
                        <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent" />
                        <Meta article={lead} light />
                        <span className="mt-3 max-w-xl font-display text-[1.4rem] font-bold leading-tight text-white sm:text-[1.9rem]">
                            {lead.title}
                        </span>
                        {lead.excerpt && (
                            <span className="mt-2 line-clamp-2 max-w-xl text-[0.95rem] leading-relaxed text-white/80">{lead.excerpt}</span>
                        )}
                    </Link>

                    {rest.length > 0 && (
                        <ul className="grid gap-4">
                            {rest.map((article) => (
                                <li key={article.slug}>
                                    <Link
                                        href={`/novosti/${article.slug}`}
                                        className="group flex h-full gap-4 rounded-[1.5rem] bg-white p-3 transition-shadow hover:shadow-[0_18px_40px_-26px_rgb(13_61_54/0.55)]"
                                    >
                                        <span className="relative w-28 shrink-0 overflow-hidden rounded-2xl bg-teal-950 sm:w-36">
                                            <ClinicImage
                                                crop={article.image ?? 'fasada'}
                                                decorative
                                                className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                                                sizes="144px"
                                            />
                                        </span>
                                        <span className="flex min-w-0 flex-col justify-center py-2 pr-2">
                                            <Meta article={article} />
                                            <span className="mt-2 font-display text-[1.05rem] font-semibold leading-snug text-ink transition-colors group-hover:text-teal-800">
                                                {article.title}
                                            </span>
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    )}
                </Reveal>
            </div>
        </section>
    );
}
