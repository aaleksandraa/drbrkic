import { useEffect, useState, type ReactNode } from 'react';
import SiteLayout from '@/layout/SiteLayout';
import PageHero from '@/components/PageHero';
import {
    privacyDataCategories,
    privacyDisclosureCases,
    privacyLegalBases,
    privacyCookies,
    privacyPolicyIntro,
    privacyPolicyPdfHref,
    privacyProcessingPurposes,
    privacyUserRights,
} from '@/data/privacyPolicy';
import type { SeoData, ServiceHeroPhoto } from '@/types';

function Section({
    id,
    number,
    title,
    children,
}: {
    id: string;
    number: string;
    title: string;
    children: ReactNode;
}) {
    return (
        <section id={id} aria-labelledby={`${id}-naslov`} className="scroll-mt-24 border-t border-ink/10 pt-10 first:border-t-0 first:pt-0">
            <h2 id={`${id}-naslov`} className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-display text-xl font-bold text-ink sm:text-2xl">
                <span className="meta-label tabular-nums text-teal-600">{number}</span>
                {title}
            </h2>
            <div className="mt-4 space-y-4 text-[0.98rem] leading-relaxed text-ink-soft">{children}</div>
        </section>
    );
}

function CookieControls() {
    const [choice, setChoice] = useState<'granted' | 'denied' | null>(null);

    useEffect(() => {
        const sync = () => {
            try {
                const value = localStorage.getItem('drbrkic-analytics');
                setChoice(value === 'granted' || value === 'denied' ? value : null);
            } catch {
                setChoice(null);
            }
        };
        sync();
        window.addEventListener('drbrkic-cookies', sync);
        return () => window.removeEventListener('drbrkic-cookies', sync);
    }, []);

    const status =
        choice === 'granted'
            ? 'Sačuvano: analitika je prihvaćena.'
            : choice === 'denied'
              ? 'Sačuvano: neobavezni kolačići su odbijeni.'
              : 'Izbor još nije sačuvan.';

    return (
        <div className="rounded-lg border border-ink/10 bg-white p-4 sm:p-5">
            <p className="font-semibold text-ink">{status}</p>
            <div className="mt-4 flex flex-wrap gap-2">
                <button
                    type="button"
                    onClick={() => window.drbrkicCookies?.deny()}
                    className="inline-flex min-h-11 items-center rounded-[3px] border border-ink/20 px-4 text-[0.92rem] font-semibold text-ink transition-colors hover:border-teal-700 hover:text-teal-800"
                >
                    Odbij sve i povuci saglasnost
                </button>
                <button
                    type="button"
                    onClick={() => window.drbrkicCookies?.open()}
                    className="inline-flex min-h-11 items-center rounded-[3px] bg-teal-700 px-4 text-[0.92rem] font-semibold text-white transition-colors hover:bg-teal-800"
                >
                    Podesi kolačiće
                </button>
            </div>
        </div>
    );
}

function BulletList({ items }: { items: string[] }) {
    return (
        <ul className="space-y-2.5">
            {items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                    <span aria-hidden="true" className="mt-[9px] size-1.5 shrink-0 bg-teal-600" />
                    <span>{item}</span>
                </li>
            ))}
        </ul>
    );
}

export default function PrivacyPolicy({ seo, pageHero }: { seo: SeoData; pageHero: ServiceHeroPhoto }) {
    return (
        <SiteLayout seo={seo}>
            <PageHero
                label="Politika privatnosti"
                title="Zaštita ličnih podataka"
                intro="Način na koji ZU SC Dr Brkić prikuplja, obrađuje i štiti lične i zdravstvene podatke pacijenata, posjetilaca web stranice i kandidata za posao."
                photo={pageHero}
                crumbs={[{ label: 'Početna', href: '/' }, { label: 'Politika privatnosti' }]}
            >
                <a
                    href={privacyPolicyPdfHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex min-h-12 items-center rounded-[3px] border border-ink/20 bg-paper/90 px-6 text-[0.9375rem] font-semibold text-ink transition-colors hover:border-teal-600 hover:text-teal-800"
                >
                    Preuzmi PDF verziju
                </a>
            </PageHero>

            <div className="mx-auto max-w-[820px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
                <p className="text-[1.02rem] leading-relaxed text-ink">{privacyPolicyIntro}</p>

                <div className="mt-12 space-y-10">
                    <Section id="rukovalac" number="01" title="Podaci o rukovaocu ličnih podataka">
                        <p>
                            <strong className="font-semibold text-ink">Zdravstvena ustanova Specijalistički centar „Dr Brkić“</strong>
                        </p>
                        <p>Mala Bukovica bb, 74000 Doboj, Bosna i Hercegovina</p>
                        <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
                            <span className="meta-label text-ink-faint">Telefon</span>
                            <span className="tabular-nums text-ink">(+387 53) 961 777, 223 751</span>
                        </p>
                        <p>
                            <a href="mailto:info@drbrkic.ba" className="font-semibold text-teal-700 hover:text-teal-900">
                                info@drbrkic.ba
                            </a>
                            {' · '}
                            <a href="mailto:zu.dr.brkic@gmail.com" className="font-semibold text-teal-700 hover:text-teal-900">
                                zu.dr.brkic@gmail.com
                            </a>
                        </p>
                    </Section>

                    <Section id="dpo" number="02" title="Podaci o službeniku za zaštitu ličnih podataka">
                        <p>
                            <strong className="font-semibold text-ink">Zdravstvena ustanova Specijalistički centar „Dr Brkić“</strong>
                        </p>
                        <p>Mala Bukovica bb, 74000 Doboj, Bosna i Hercegovina</p>
                        <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
                            <span className="meta-label text-ink-faint">Telefon</span>
                            <span className="tabular-nums text-ink">(+387 53) 961 777, 223 751</span>
                        </p>
                        <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
                            <span className="meta-label text-ink-faint">E-mail</span>
                            <a href="mailto:dpo@drbrkic.ba" className="font-semibold text-teal-700 hover:text-teal-900">
                                dpo@drbrkic.ba
                            </a>
                        </p>
                    </Section>

                    <Section id="prikupljanje" number="03" title="Prikupljanje i obrada ličnih podataka i svrha obrade">
                        <p>
                            Vaši lični podaci prikupljaju se usmeno, u pisanom obliku, putem pozivnog centra, internetske
                            stranice, telefonskih razgovora, pismeno ili sličnim kanalima u cilju pružanja usluga poput
                            zaštite javnog zdravlja, preventivne medicine, medicinske dijagnostike, liječenja i terapija
                            koje nudi ZU SC „Dr Brkić“, ili za planiranje i upravljanje zdravstvenim uslugama i
                            finansiranjem, u skladu s područjem poslovanja.
                        </p>
                        <p>
                            Ustanova može obrađivati lične i posebne kategorije ličnih podataka, posebno zdravstvene
                            podatke, u ograničenoj mjeri u opšte svrhe ili u bilo koje druge svrhe, uključujući sljedeće
                            kategorije:
                        </p>
                        <ul className="space-y-4">
                            {privacyDataCategories.map((item) => (
                                <li key={item.title}>
                                    <p className="font-semibold text-ink">{item.title}</p>
                                    <p className="mt-1">{item.text}</p>
                                </li>
                            ))}
                        </ul>
                        <p className="pt-2">Sve vrste ličnih podataka mogu se obrađivati u sljedeće svrhe:</p>
                        <BulletList items={privacyProcessingPurposes} />
                        <p>
                            Lični podaci dobijeni i obrađeni u skladu s važećim zakonima i propisima mogu se pohraniti
                            u fizičke arhive i/ili informacione sisteme ZU SC „Dr Brkić“ te se čuvati na digitalnoj i
                            fizičkoj platformi.
                        </p>
                    </Section>

                    <Section id="pravni-osnov" number="04" title="Pravni osnov obrade ličnih podataka">
                        <p>Obrada ličnih podataka zasniva se na:</p>
                        <BulletList items={privacyLegalBases} />
                    </Section>

                    <Section id="prenos" number="05" title="Prenos ličnih podataka u treće zemlje">
                        <p>
                            U okviru obavljanja djelatnosti zdravstvene ustanove, zadržavamo pravo da vaše lične podatke,
                            uz primjenu odgovarajućih organizacionih i tehničkih mjera zaštite, proslijedimo u treće
                            zemlje doktorima specijalistima koji sarađuju sa ustanovom, u slučajevima kada, zbog
                            opravdane spriječenosti, nisu u mogućnosti da očitaju nalaz i daju stručno mišljenje u
                            prostorijama zdravstvene ustanove.
                        </p>
                    </Section>

                    <Section id="prava" number="06" title="Prava korisnika">
                        <p>U skladu sa Zakonom o zaštiti ličnih podataka Bosne i Hercegovine, imate pravo da:</p>
                        <BulletList items={privacyUserRights} />
                        <p>
                            Ostvarivanje navedenih prava možete zatražiti obraćanjem službeniku za zaštitu podataka na{' '}
                            <a href="mailto:dpo@drbrkic.ba" className="font-semibold text-teal-700 hover:text-teal-900">
                                dpo@drbrkic.ba
                            </a>
                            . Na vaš zahtjev odgovaramo bez nepotrebnog odlaganja, a najkasnije u roku od 30 dana od
                            prijema zahtjeva.
                        </p>
                        <p>
                            Imate pravo podnijeti prigovor nadležnom nadzornom organu — Agenciji za zaštitu ličnih
                            podataka BiH — ukoliko smatrate da je obrada vaših ličnih podataka suprotna važećim
                            propisima.
                        </p>
                    </Section>

                    <Section id="kolacici" number="07" title="Kolačići">
                        <p>{privacyCookies.intro}</p>
                        <p>
                            <strong className="font-semibold text-ink">Neophodni.</strong> {privacyCookies.necessary}
                        </p>
                        <p>
                            <strong className="font-semibold text-ink">Analitika.</strong> {privacyCookies.analytics}
                        </p>
                        <CookieControls />
                        <p>
                            Analitika je uključena čim se stranica otvori. Odbijanje ili povlačenje je gasi i briše sačuvani izbor
                            za analitiku u ovom pregledniku. Zahtjev možete uputiti i službeniku za zaštitu podataka na{' '}
                            <a href="mailto:dpo@drbrkic.ba" className="font-semibold text-teal-700 hover:text-teal-900">
                                dpo@drbrkic.ba
                            </a>
                            .
                        </p>
                    </Section>

                    <Section id="otkrivanje" number="08" title="Zakonski osnov otkrivanja ličnih podataka">
                        <p>
                            Vaši podaci mogu biti otkriveni trećoj strani, odnosno sudu, tužilaštvu i policijskoj ili
                            bezbjednosnoj agenciji samo u sljedećim slučajevima:
                        </p>
                        <BulletList items={privacyDisclosureCases} />
                        <p>
                            ZU SC „Dr Brkić“ zadržava pravo da u skladu sa zakonom izvrši reviziju i izmjenu politike
                            privatnosti, koja će biti objavljena i dostupna svim korisnicima web stranice.
                        </p>
                    </Section>
                </div>
            </div>
        </SiteLayout>
    );
}
