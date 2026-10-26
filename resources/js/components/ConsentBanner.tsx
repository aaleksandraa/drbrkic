import { Link, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import type { SharedProps } from '@/types';

const STORAGE_KEY = 'drbrkic-analytics';

declare global {
    interface Window {
        gtag?: (...args: unknown[]) => void;
    }
}

function storedChoice(): 'granted' | 'denied' | null {
    try {
        const value = localStorage.getItem(STORAGE_KEY);
        return value === 'granted' || value === 'denied' ? value : null;
    } catch {
        return null;
    }
}

export default function ConsentBanner() {
    const { trackingEnabled } = usePage<SharedProps>().props;
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (!trackingEnabled) {
            setOpen(false);
            return;
        }

        setOpen(storedChoice() === null);
    }, [trackingEnabled]);

    if (!open) {
        return null;
    }

    const choose = (choice: 'granted' | 'denied') => {
        try {
            localStorage.setItem(STORAGE_KEY, choice);
        } catch {
            // Private mode can block storage; the choice still applies to this page.
        }

        window.gtag?.('consent', 'update', {
            analytics_storage: choice,
        });
        setOpen(false);
    };

    return (
        <div className="fixed inset-x-0 bottom-0 z-50 border-t border-ink/10 bg-paper/95 backdrop-blur">
            <div className="mx-auto flex max-w-[1360px] flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
                <p className="max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft">
                    Koristimo Google Analytics da vidimo koje stranice su posjećene. Analitika se uključuje tek kada prihvatite.{' '}
                    <Link href="/politika-privatnosti" className="font-semibold text-teal-700 hover:text-teal-900">
                        Politika privatnosti
                    </Link>
                </p>
                <div className="flex shrink-0 gap-2">
                    <button
                        type="button"
                        onClick={() => choose('denied')}
                        className="inline-flex h-11 items-center rounded-[3px] border border-ink/15 px-4 text-[0.92rem] font-semibold text-ink transition-colors hover:border-ink/30"
                    >
                        Odbij
                    </button>
                    <button
                        type="button"
                        onClick={() => choose('granted')}
                        className="inline-flex h-11 items-center rounded-[3px] bg-teal-600 px-4 text-[0.92rem] font-semibold text-white transition-colors hover:bg-teal-700"
                    >
                        Prihvati
                    </button>
                </div>
            </div>
        </div>
    );
}
