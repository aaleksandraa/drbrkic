import { router, useForm, usePage } from '@inertiajs/react';
import Seo from '@/components/Seo';
import type { SeoData, SharedProps } from '@/types';

interface Channel {
    value: string;
    locked: boolean;
    active: boolean;
    source: 'env' | 'admin' | null;
    invalid: boolean;
}

interface SeoSettingsProps {
    channels: {
        ga4: Channel;
        gtm: Channel;
        gsc: Channel;
    };
    links: {
        sitemap: string;
        robots: string;
        llms: string;
        llmsFull: string;
    };
    seo: SeoData;
}

const inputClass = 'mt-2 h-12 w-full border border-ink/15 bg-paper px-3 text-ink outline-none focus:border-teal-600 disabled:bg-mineral disabled:text-ink-soft';

export default function SeoSettings({ channels, links, seo }: SeoSettingsProps) {
    const { flash } = usePage<SharedProps & { flash: { success: string | null } }>().props;
    const form = useForm({
        ga4_id: channels.ga4.value,
        gtm_id: channels.gtm.value,
        gsc_verification: channels.gsc.value,
    });

    return (
        <>
            <Seo seo={seo} />
            <main className="min-h-screen bg-mineral">
                <header className="border-b border-ink/10 bg-paper">
                    <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 py-5 sm:px-6">
                        <div>
                            <p className="meta-label text-teal-700">Administracija</p>
                            <h1 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">Analitika i SEO</h1>
                        </div>
                        <div className="flex items-center gap-4">
                            <a href="/" className="text-[0.92rem] font-semibold text-teal-700 hover:text-teal-900">Sajt</a>
                            <button
                                type="button"
                                onClick={() => router.post('/admin/logout')}
                                className="text-[0.92rem] font-semibold text-ink-soft hover:text-ink"
                            >
                                Odjava
                            </button>
                        </div>
                    </div>
                </header>

                <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
                    {flash.success && (
                        <p className="mb-6 border border-teal-600/30 bg-teal-50 px-4 py-3 text-[0.95rem] text-teal-900">{flash.success}</p>
                    )}

                    <form
                        className="border border-ink/10 bg-paper p-5 sm:p-8"
                        onSubmit={(event) => {
                            event.preventDefault();
                            form.put('/admin');
                        }}
                    >
                        <h2 className="font-display text-xl font-bold text-ink">Google Analytics</h2>
                        <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">
                            Measurement ID iz Analyticsa (Admin, Data streams) ili GTM container. Ako su oba popunjena, učitava se samo Tag Manager da se posjeta ne broji dvaput. Tag se pali čim posjetilac otvori stranicu i gasi se ako odbije analitiku.
                        </p>

                        <Field
                            label="GA4 measurement ID"
                            hint="Format G-XXXXXXXX"
                            channel={channels.ga4}
                            error={form.errors.ga4_id}
                            value={form.data.ga4_id}
                            onChange={(value) => form.setData('ga4_id', value)}
                        />
                        {channels.gtm.active && channels.ga4.value && (
                            <p className="mt-2 text-[0.88rem] text-ink-soft">GA4 ID ostaje sačuvan, ali se ne ubacuje odvojeno dok je Tag Manager uključen.</p>
                        )}

                        <Field
                            label="Google Tag Manager"
                            hint="Format GTM-XXXXXXX. Ostavite prazno ako koristite samo GA4."
                            channel={channels.gtm}
                            error={form.errors.gtm_id}
                            value={form.data.gtm_id}
                            onChange={(value) => form.setData('gtm_id', value)}
                        />

                        <h2 className="mt-10 font-display text-xl font-bold text-ink">Search Console</h2>
                        <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">
                            U Search Console otvorite potvrdu vlasništva, izaberite HTML tag i zalijepite kod ili cijeli meta tag. Zatim u Search Console dodajte sitemap ispod.
                        </p>

                        <Field
                            label="Verifikacioni kod"
                            hint="Samo content vrijednost, ili cijeli meta tag."
                            channel={channels.gsc}
                            error={form.errors.gsc_verification}
                            value={form.data.gsc_verification}
                            onChange={(value) => form.setData('gsc_verification', value)}
                        />

                        <button
                            type="submit"
                            disabled={form.processing}
                            className="mt-8 inline-flex h-12 items-center justify-center rounded-[3px] bg-teal-600 px-6 font-semibold text-white transition-colors hover:bg-teal-700 disabled:opacity-60"
                        >
                            Sačuvaj postavke
                        </button>
                        <p className="mt-4 text-[0.88rem] leading-relaxed text-ink-soft">
                            Ista polja mogu stajati u okruženju kao GA4_MEASUREMENT_ID, GTM_CONTAINER_ID i GOOGLE_SITE_VERIFICATION. Popunjena env vrijednost ima prednost i polje u panelu je zaključano.
                        </p>
                    </form>

                    <section className="mt-8 border border-ink/10 bg-paper p-5 sm:p-8">
                        <h2 className="font-display text-xl font-bold text-ink">Mapa i AI</h2>
                        <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">
                            Sitemap, robots.txt i llms.txt se grade iz objavljenog sadržaja. /admin, /v1 i /v2 nisu u mapi i nisu za indeksiranje. AI crawleri smiju čitati javne stranice.
                        </p>
                        <ul className="mt-6 space-y-3">
                            <li><Resource label="Sitemap" href={links.sitemap} /></li>
                            <li><Resource label="Robots" href={links.robots} /></li>
                            <li><Resource label="llms.txt" href={links.llms} /></li>
                            <li><Resource label="llms-full.txt" href={links.llmsFull} /></li>
                        </ul>
                    </section>
                </div>
            </main>
        </>
    );
}

function Field({
    label,
    hint,
    channel,
    error,
    value,
    onChange,
}: {
    label: string;
    hint: string;
    channel: Channel;
    error?: string;
    value: string;
    onChange: (value: string) => void;
}) {
    const status = channel.invalid
        ? 'Neispravan format'
        : channel.active
            ? 'Aktivno'
            : 'Nije postavljeno';
    const source = channel.source === 'env' ? 'Iz .env' : channel.source === 'admin' ? 'Iz panela' : null;

    return (
        <label className="mt-6 block">
            <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-semibold text-ink">{label}</span>
                <span className={`meta-label ${channel.active ? 'text-teal-700' : 'text-ink-faint'}`}>{status}</span>
                {source && <span className="meta-label text-ink-faint">{source}</span>}
            </span>
            <input
                value={value}
                disabled={channel.locked}
                onChange={(event) => onChange(event.target.value)}
                className={inputClass}
                spellCheck={false}
            />
            <span className="mt-2 block text-[0.85rem] text-ink-soft">{channel.locked ? 'Zaključano jer je vrijednost u okruženju.' : hint}</span>
            {error && <span className="mt-2 block text-[0.88rem] text-crimson">{error}</span>}
        </label>
    );
}

function Resource({ label, href }: { label: string; href: string }) {
    return (
        <a href={href} className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-teal-800 hover:text-teal-950">
            <span className="font-semibold">{label}</span>
            <span className="break-all text-[0.88rem] text-ink-soft">{href}</span>
        </a>
    );
}
