import { Link } from '@inertiajs/react';
import DoctorPortrait, { doctorCrop } from '@/components/DoctorPortrait';

export interface DoctorListItem {
    name: string;
    slug: string;
    title: string | null;
    specialty: string | null;
    photo: string | null;
}

export default function DoctorList({ doctors, heading, intro }: { doctors: DoctorListItem[]; heading: string; intro?: string }) {
    if (doctors.length === 0) return null;

    return (
        <section aria-labelledby="doktori" className="mt-12 sm:mt-16">
            <h2 id="doktori" className="font-display text-2xl font-bold text-ink">
                {heading}
            </h2>
            {intro && <p className="mt-3 max-w-3xl text-[0.95rem] leading-relaxed text-ink-soft">{intro}</p>}
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {doctors.map((doctor) => (
                    <li key={doctor.slug}>
                        <Link
                            href={`/doktori/${doctor.slug}`}
                            prefetch
                            className="group flex items-center gap-4 border border-ink/12 bg-paper p-3 transition-colors hover:border-teal-500 hover:bg-teal-50/60"
                        >
                            <DoctorPortrait
                                name={doctor.name}
                                photo={doctor.photo}
                                crop={doctorCrop(doctor.slug)}
                                sizes="80px"
                                className="h-[5.5rem] w-[4.5rem] shrink-0"
                            />
                            <span className="min-w-0 flex-1">
                                <span className="block font-display text-[1.05rem] font-semibold text-ink group-hover:text-teal-800">
                                    {doctor.name}
                                </span>
                                {(doctor.title ?? doctor.specialty) && (
                                    <span className="mt-0.5 block text-[0.88rem] leading-snug text-ink-soft">{doctor.title ?? doctor.specialty}</span>
                                )}
                                <span className="mt-1.5 inline-flex items-center gap-1.5 text-[0.82rem] font-semibold text-teal-700">
                                    Profil doktora
                                    <svg aria-hidden="true" viewBox="0 0 24 12" className="h-2 w-4 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="1.6">
                                        <path d="M0 6h22M17 1l5 5-5 5" />
                                    </svg>
                                </span>
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}
