import { useEffect, useState } from 'react';

interface Range {
    open: number;
    close: number;
}

export interface OpenStatus {
    isOpen: boolean;
    label: string;
}

const DAY_NAMES = ['nedjelju', 'ponedjeljak', 'utorak', 'srijedu', 'četvrtak', 'petak', 'subotu'];
const WEEKDAY_INDEX: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

function parseRange(text: string): Range | null {
    const match = text.match(/(\d{1,2}):(\d{2})\s*[–—-]\s*(\d{1,2}):(\d{2})/);
    if (!match) return null;
    const [, oh, om, ch, cm] = match.map(Number);
    return { open: oh * 60 + om, close: ch * 60 + cm };
}

const formatMinutes = (minutes: number) =>
    `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;

function clinicNow(): { day: number; minutes: number } {
    const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Sarajevo',
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23',
    }).formatToParts(new Date());
    const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';

    return {
        day: WEEKDAY_INDEX[get('weekday')] ?? new Date().getDay(),
        minutes: Number(get('hour')) * 60 + Number(get('minute')),
    };
}

function computeStatus(weekdays: string, saturday: string): OpenStatus | null {
    const weekdayRange = parseRange(weekdays);
    if (!weekdayRange) return null;

    const saturdayRange = parseRange(saturday);
    const schedule: (Range | null)[] = [null, weekdayRange, weekdayRange, weekdayRange, weekdayRange, weekdayRange, saturdayRange];
    const { day, minutes } = clinicNow();
    const today = schedule[day];

    if (today && minutes >= today.open && minutes < today.close) {
        return { isOpen: true, label: `Otvoreno do ${formatMinutes(today.close)}` };
    }

    if (today && minutes < today.open) {
        return { isOpen: false, label: `Otvaramo danas u ${formatMinutes(today.open)}` };
    }

    for (let offset = 1; offset <= 7; offset++) {
        const nextDay = (day + offset) % 7;
        const next = schedule[nextDay];
        if (next) {
            const when = offset === 1 ? 'sutra' : `u ${DAY_NAMES[nextDay]}`;
            return { isOpen: false, label: `Otvaramo ${when} u ${formatMinutes(next.open)}` };
        }
    }

    return null;
}

/** Client-only so server HTML never disagrees with the visitor's clock. */
export function useOpenStatus(weekdays: string, saturday: string): OpenStatus | null {
    const [status, setStatus] = useState<OpenStatus | null>(null);

    useEffect(() => {
        const update = () => setStatus(computeStatus(weekdays, saturday));
        update();
        const timer = window.setInterval(update, 60_000);
        return () => window.clearInterval(timer);
    }, [weekdays, saturday]);

    return status;
}
