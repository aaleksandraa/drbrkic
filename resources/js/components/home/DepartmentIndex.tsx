import { Link } from '@inertiajs/react';
import Reveal from '@/components/Reveal';
import { SectionMeta } from '@/components/Motif';
import ClinicImage from '@/components/ClinicImage';
import type { HomeDepartment } from '@/types';

const SUBTITLES: Record<string, string> = {
    radiologija: 'MR, CT, RTG, mamografija i ultrazvuk',
    laboratorija: 'Laboratorijske analize',
    'porodicna-medicina': 'Briga o zdravlju cijele porodice',
    'medicina-rada': 'Pregledi i ljekarska uvjerenja',
    fizijatrija: 'Fizikalna terapija i rehabilitacija',
    'specijalisticki-pregledi': 'Konsultacije sa specijalistima',
};

const PHOTOS = new Set(Object.keys(SUBTITLES));

function DepartmentPhoto({ department }: { department: HomeDepartment }) {
    const className =
        'aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] sm:aspect-[16/10]';

    if (!PHOTOS.has(department.slug)) {
        return (
            <ClinicImage
                crop={department.image ?? 'fasada'}
                decorative
                className={className}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 128px"
            />
        );
    }

    const base = `/images/odjeljenja/${department.slug}`;

    return (
        <picture>
            <source type="image/webp" srcSet={`${base}.webp`} />
            <img src={`${base}.jpg`} alt="" width={320} height={200} loading="lazy" decoding="async" className={className} />
        </picture>
    );
}

export default function DepartmentIndex({ departments }: { departments: HomeDepartment[] }) {
    return (
        <section id="odjeljenja" aria-labelledby="odjeljenja-naslov" className="bg-paper py-14 lg:py-24">
            <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
                <Reveal>
                    <SectionMeta index="03" label="Struktura ustanove" />
                    <h2
                        id="odjeljenja-naslov"
                        className="mt-5 font-display text-[2rem] font-bold tracking-[-0.02em] text-ink sm:text-4xl lg:text-[2.75rem]"
                    >
                        Odjeljenja
                    </h2>
                </Reveal>

                <Reveal as="ul" className="mt-6 sm:mt-10 sm:grid sm:grid-cols-2 sm:gap-x-5 sm:gap-y-9 lg:grid-cols-3 lg:gap-x-6">
                    {departments.map((department) => (
                        <li
                            key={department.slug}
                            className="relative py-2.5 after:absolute after:bottom-0 after:left-[calc(7.5rem+1rem)] after:right-0 after:h-px after:bg-ink/10 last:after:hidden sm:py-0 sm:after:hidden"
                        >
                            <Link
                                href={`/odjeljenja/${department.slug}`}
                                className="group flex items-center gap-4 sm:flex-col sm:items-stretch sm:gap-0"
                            >
                                <span className="block w-[7.5rem] shrink-0 overflow-hidden rounded-lg bg-mineral sm:w-full">
                                    <DepartmentPhoto department={department} />
                                </span>

                                <span className="flex min-w-0 flex-1 items-center gap-3 sm:mt-4 sm:items-start">
                                    <span className="min-w-0 flex-1">
                                        <span className="block font-display text-[1.12rem] font-bold leading-snug text-ink transition-colors group-hover:text-teal-800 sm:text-[1.3rem]">
                                            {department.name}
                                        </span>
                                        <span className="mt-0.5 block text-[0.88rem] leading-snug text-ink-soft sm:mt-1 sm:text-[0.95rem]">
                                            {SUBTITLES[department.slug] ?? department.shortDescription}
                                        </span>
                                    </span>
                                    <svg
                                        aria-hidden="true"
                                        viewBox="0 0 24 12"
                                        className="h-3 w-6 shrink-0 text-teal-600 transition-transform group-hover:translate-x-1 sm:mt-2"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.6"
                                    >
                                        <path d="M0 6h22M17 1l5 5-5 5" />
                                    </svg>
                                </span>
                            </Link>
                        </li>
                    ))}
                </Reveal>
            </div>
        </section>
    );
}
