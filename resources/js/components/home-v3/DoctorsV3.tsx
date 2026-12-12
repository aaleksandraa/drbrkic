import { useRef } from 'react';
import { Link } from '@inertiajs/react';
import Reveal from '@/components/Reveal';
import DoctorPortrait, { doctorCrop } from '@/components/DoctorPortrait';
import { ArrowRightIcon } from '@/components/home-v2/icons';
import type { HomeDoctor } from '@/types';

function ScrollButton({ direction, onClick }: { direction: 'prev' | 'next'; onClick: () => void }) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-label={direction === 'prev' ? 'Prethodni doktori' : 'Sljedeći doktori'}
            className="flex size-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-ink"
        >
            <ArrowRightIcon className={`h-2.5 w-5 ${direction === 'prev' ? 'rotate-180' : ''}`} />
        </button>
    );
}

export default function DoctorsV3({ doctors }: { doctors: HomeDoctor[] }) {
    const track = useRef<HTMLUListElement>(null);

    if (doctors.length === 0) return null;

    const scroll = (dir: 1 | -1) => {
        const el = track.current;
        if (!el) return;
        el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
    };

    return (
        <section aria-labelledby="v3-tim" className="overflow-hidden bg-ink py-14 text-white lg:py-20">
            <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
                <Reveal className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <h2 id="v3-tim" className="font-display text-[1.85rem] font-bold tracking-[-0.025em] sm:text-[2.4rem]">
                            Ljudi koji vas pregledaju
                        </h2>
                        <p className="mt-2 max-w-lg text-[0.98rem] text-white/65">
                            Doktori i specijalisti sa dugogodišnjim iskustvom u Doboju i regiji.
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="hidden gap-2 sm:flex">
                            <ScrollButton direction="prev" onClick={() => scroll(-1)} />
                            <ScrollButton direction="next" onClick={() => scroll(1)} />
                        </span>
                        <Link
                            href="/doktori"
                            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[0.88rem] font-semibold text-ink transition-colors hover:bg-teal-300"
                        >
                            Svi doktori
                            <ArrowRightIcon className="h-2.5 w-5 shrink-0" />
                        </Link>
                    </div>
                </Reveal>

                <Reveal>
                    <ul
                        ref={track}
                        className="-mx-4 mt-8 grid snap-x snap-mandatory auto-cols-[76%] grid-flow-col gap-3 overflow-x-auto scroll-px-4 px-4 pb-3 [scrollbar-width:none] sm:mx-0 sm:auto-cols-[calc((100%-1rem)/2)] sm:scroll-px-0 sm:gap-4 sm:px-0 lg:auto-cols-[calc((100%-3rem)/4)] [&::-webkit-scrollbar]:hidden"
                    >
                        {doctors.map((doctor) => (
                            <li key={doctor.slug} className="snap-start">
                                <Link href={`/doktori/${doctor.slug}`} className="group block">
                                    <DoctorPortrait
                                        name={doctor.name}
                                        photo={doctor.photo}
                                        crop={doctorCrop(doctor.slug)}
                                        className="aspect-[4/5] rounded-[1.5rem]"
                                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 76vw"
                                    />
                                    <span className="mt-4 block font-display text-[1.15rem] font-semibold leading-snug transition-colors group-hover:text-teal-300">
                                        {doctor.name}
                                    </span>
                                    {(doctor.specialty || doctor.title) && (
                                        <span className="mt-1 block text-[0.88rem] text-white/60">
                                            {doctor.specialty ?? doctor.title}
                                        </span>
                                    )}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </Reveal>
            </div>
        </section>
    );
}
