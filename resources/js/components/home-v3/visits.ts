import { useEffect, useState } from 'react';
import type { SpecialistVisitItem } from '@/types';

const WEEKDAYS = ['Nedjelja', 'Ponedjeljak', 'Utorak', 'Srijeda', 'Četvrtak', 'Petak', 'Subota'];

export function weekdayName(date?: string): string | null {
    if (!date) return null;
    const day = new Date(`${date}T12:00:00Z`).getUTCDay();
    return Number.isNaN(day) ? null : WEEKDAYS[day];
}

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

export function visitsWord(count: number): string {
    const lastTwo = count % 100;
    const last = count % 10;
    if (last === 1 && lastTwo !== 11) return 'najavljen termin';
    if (last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14)) return 'najavljena termina';
    return 'najavljenih termina';
}

export function googleCalendarHref(visit: SpecialistVisitItem, location: string): string | null {
    if (!visit.date) return null;
    const ymd = visit.date.replace(/-/g, '');
    const time = (value: string | null, fallback: string) => (value ?? fallback).replace(':', '') + '00';
    const dates = visit.startTime
        ? `${ymd}T${time(visit.startTime, '08:00')}/${ymd}T${time(visit.endTime, visit.startTime)}`
        : `${ymd}/${new Date(Date.parse(`${visit.date}T00:00:00Z`) + 86_400_000).toISOString().slice(0, 10).replace(/-/g, '')}`;

    const title = [visit.specialty, visit.doctorName].filter(Boolean).join(' — ');
    const params = new URLSearchParams({
        action: 'TEMPLATE',
        text: `${title} · ZU Dr Brkić`,
        dates,
        ctz: 'Europe/Sarajevo',
        location,
        details: visit.note ?? 'Termin zakazujete pozivom na recepciju.',
    });

    return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
