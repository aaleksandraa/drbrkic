import { useEffect, useState } from 'react';

function clinicToday(): string {
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Sarajevo' }).format(new Date());
}

/** Client-only so server HTML never disagrees with the visitor's clock. */
export function useClinicToday(): string | null {
    const [today, setToday] = useState<string | null>(null);

    useEffect(() => {
        setToday(clinicToday());
    }, []);

    return today;
}

export function countdownLabel(date: string | undefined, today: string | null): string | null {
    if (!date || !today) return null;
    const days = Math.round((Date.parse(`${date}T00:00:00Z`) - Date.parse(`${today}T00:00:00Z`)) / 86_400_000);
    if (Number.isNaN(days) || days < 0) return null;
    if (days === 0) return 'Danas';
    if (days === 1) return 'Sutra';
    const unit = days % 10 === 1 && days % 100 !== 11 ? 'dan' : 'dana';
    return `Za ${days} ${unit}`;
}
