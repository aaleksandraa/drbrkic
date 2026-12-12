import { useRef, useState, type ComponentType, type KeyboardEvent, type SVGProps } from 'react';
import { Link } from '@inertiajs/react';
import Reveal from '@/components/Reveal';
import ClinicImage from '@/components/ClinicImage';
import {
    ArrowRightIcon,
    DepartmentsIcon,
    FamilyIcon,
    MedkitIcon,
    MicroscopeIcon,
    ScanIcon,
    StethoscopeIcon,
    TherapyIcon,
} from '@/components/home-v2/icons';
import type { HomeDepartment } from '@/types';

const ICONS: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
    radiologija: ScanIcon,
    laboratorija: MicroscopeIcon,
    'porodicna-medicina': FamilyIcon,
    'medicina-rada': MedkitIcon,
    fizijatrija: TherapyIcon,
    'specijalisticki-pregledi': StethoscopeIcon,
};

const IMAGES: Record<string, string> = {
    radiologija: '/images/blog/ct1-670x446.jpg',
    laboratorija: '/images/blog/uredjaj-670x446.jpg',
    'porodicna-medicina': '/images/tim/dr-radenka-markovic.jpg',
    'medicina-rada': '/images/tim/cijeli-tim-unutar.jpg',
    fizijatrija: '/images/usluge/shockwave-terapija.jpg',
    'specijalisticki-pregledi': '/images/tim/dr-jovica-brkic.jpg',
};

const MAX_SERVICES = 8;

export default function DepartmentExplorerV3({ departments }: { departments: HomeDepartment[] }) {
    const [active, setActive] = useState(0);
    const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

    if (departments.length === 0) return null;

    const current = departments[Math.min(active, departments.length - 1)];
    const extra = current.services.length - MAX_SERVICES;

    const focusTab = (index: number) => {
        const next = (index + departments.length) % departments.length;
        setActive(next);
        tabRefs.current[next]?.focus();
    };

    const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
        const keys: Record<string, number> = {
            ArrowRight: index + 1,
            ArrowDown: index + 1,
            ArrowLeft: index - 1,
            ArrowUp: index - 1,
            Home: 0,
            End: departments.length - 1,
        };
        if (event.key in keys) {
            event.preventDefault();
            focusTab(keys[event.key]);
        }
    };

    return (
        <section id="odjeljenja" aria-labelledby="v3-odjeljenja" className="bg-mineral py-14 lg:py-20">
            <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
                <Reveal className="max-w-2xl">
                    <h2
                        id="v3-odjeljenja"
                        className="font-display text-[1.85rem] font-bold tracking-[-0.025em] text-ink sm:text-[2.4rem]"
                    >
                        Sva odjeljenja na jednoj adresi
                    </h2>
                    <p className="mt-3 text-[1rem] leading-relaxed text-ink-soft">
                        Izaberite odjeljenje i pogledajte šta sve možete obaviti kod nas.
                    </p>
                </Reveal>

                <Reveal className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-6">
                    <div
                        role="tablist"
                        aria-label="Odjeljenja"
                        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 lg:flex-col lg:flex-nowrap lg:overflow-visible"
                    >
                        {departments.map((department, index) => {
                            const Icon = ICONS[department.slug] ?? DepartmentsIcon;
                            const selected = index === active;

                            return (
                                <button
                                    key={department.slug}
                                    ref={(el) => {
                                        tabRefs.current[index] = el;
                                    }}
                                    type="button"
                                    role="tab"
                                    id={`v3-tab-${department.slug}`}
                                    aria-selected={selected}
                                    aria-controls="v3-odjeljenje-panel"
                                    tabIndex={selected ? 0 : -1}
                                    onClick={() => setActive(index)}
                                    onKeyDown={(event) => onKeyDown(event, index)}
                                    className={`flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3 text-left text-[0.92rem] font-semibold transition-colors lg:py-3.5 ${
                                        selected
                                            ? 'bg-ink text-white shadow-[0_12px_30px_-16px_rgb(20_28_30/0.7)]'
                                            : 'bg-white text-ink hover:bg-teal-50'
                                    }`}
                                >
                                    <Icon className={`size-5 shrink-0 ${selected ? 'text-teal-300' : 'text-teal-600'}`} />
                                    {department.name}
                                </button>
                            );
                        })}
                    </div>

                    <div
                        id="v3-odjeljenje-panel"
                        role="tabpanel"
                        aria-labelledby={`v3-tab-${current.slug}`}
                        className="grid overflow-hidden rounded-[1.75rem] bg-white md:grid-cols-[1fr_1.1fr]"
                    >
                        <div className="relative min-h-[13rem] bg-teal-950 md:min-h-full">
                            <ClinicImage
                                key={current.slug}
                                crop={IMAGES[current.slug] ?? current.image ?? 'fasada'}
                                decorative
                                className="absolute inset-0 size-full object-cover"
                                sizes="(min-width: 1024px) 30vw, 100vw"
                            />
                        </div>

                        <div className="flex flex-col p-5 sm:p-7 lg:p-8">
                            <h3 className="font-display text-[1.5rem] font-bold leading-tight tracking-[-0.02em] text-ink sm:text-[1.8rem]">
                                {current.name}
                            </h3>
                            {current.shortDescription && (
                                <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-soft">{current.shortDescription}</p>
                            )}

                            {current.services.length > 0 && (
                                <ul className="mt-5 grid gap-x-4 sm:grid-cols-2">
                                    {current.services.slice(0, MAX_SERVICES).map((service) => (
                                        <li key={service.slug}>
                                            <Link
                                                href={`/usluge/${service.slug}`}
                                                className="group flex items-center justify-between gap-3 border-b border-ink/8 py-2.5 text-[0.92rem] font-medium text-ink transition-colors hover:text-teal-700"
                                            >
                                                {service.name}
                                                <ArrowRightIcon className="h-2 w-4 shrink-0 text-teal-600 opacity-0 transition-opacity group-hover:opacity-100" />
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            )}

                            <Link
                                href={`/odjeljenja/${current.slug}`}
                                className="mt-6 inline-flex w-fit items-center gap-2 rounded-2xl bg-teal-600 px-5 py-3 text-[0.9rem] font-semibold text-white transition-colors hover:bg-teal-700"
                            >
                                {extra > 0 ? `Sve usluge (+${extra})` : 'Više o odjeljenju'}
                                <ArrowRightIcon className="h-2.5 w-5 shrink-0" />
                            </Link>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
