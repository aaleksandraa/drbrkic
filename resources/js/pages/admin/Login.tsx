import { useForm } from '@inertiajs/react';
import Seo from '@/components/Seo';
import type { SeoData } from '@/types';

export default function Login({ seo }: { seo: SeoData }) {
    const form = useForm({
        email: '',
        password: '',
        remember: false,
    });

    return (
        <>
            <Seo seo={seo} />
            <main className="flex min-h-screen items-center bg-mineral px-4 py-16">
                <form
                    className="mx-auto w-full max-w-md border border-ink/10 bg-paper p-6 sm:p-8"
                    onSubmit={(event) => {
                        event.preventDefault();
                        form.post('/admin/login');
                    }}
                >
                    <p className="meta-label text-teal-700">Administracija</p>
                    <h1 className="mt-3 font-display text-3xl font-bold text-ink">Prijava</h1>
                    <p className="mt-2 text-[0.95rem] text-ink-soft">
                        Google Analytics, Search Console i mapa sajta.
                    </p>

                    <label className="mt-8 block">
                        <span className="meta-label text-ink-faint">E-mail</span>
                        <input
                            type="email"
                            name="email"
                            autoComplete="username"
                            value={form.data.email}
                            onChange={(event) => form.setData('email', event.target.value)}
                            className="mt-2 h-12 w-full border border-ink/15 bg-paper px-3 text-ink outline-none focus:border-teal-600"
                        />
                    </label>
                    {form.errors.email && <p className="mt-2 text-[0.88rem] text-crimson">{form.errors.email}</p>}

                    <label className="mt-5 block">
                        <span className="meta-label text-ink-faint">Lozinka</span>
                        <input
                            type="password"
                            name="password"
                            autoComplete="current-password"
                            value={form.data.password}
                            onChange={(event) => form.setData('password', event.target.value)}
                            className="mt-2 h-12 w-full border border-ink/15 bg-paper px-3 text-ink outline-none focus:border-teal-600"
                        />
                    </label>
                    {form.errors.password && <p className="mt-2 text-[0.88rem] text-crimson">{form.errors.password}</p>}

                    <label className="mt-5 flex items-center gap-2 text-[0.92rem] text-ink-soft">
                        <input
                            type="checkbox"
                            checked={form.data.remember}
                            onChange={(event) => form.setData('remember', event.target.checked)}
                            className="size-4 accent-teal-600"
                        />
                        Zapamti me na ovom uređaju
                    </label>

                    <button
                        type="submit"
                        disabled={form.processing}
                        className="mt-8 inline-flex h-12 w-full items-center justify-center rounded-[3px] bg-teal-600 font-semibold text-white transition-colors hover:bg-teal-700 disabled:opacity-60"
                    >
                        Prijavi se
                    </button>
                </form>
            </main>
        </>
    );
}
