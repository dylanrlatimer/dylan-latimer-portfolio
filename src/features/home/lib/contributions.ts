import type { Activity } from 'react-activity-calendar';

export type Year = number | 'last';

export const YEAR_OPTIONS: { value: Year }[] = [{ value: 'last' }, { value: 2026 }, { value: 2025 }, { value: 2024 }];

export const CONTRIBUTION_THEME = {
  dark: [
    'var(--v2-contribution-empty)',
    'var(--v2-contribution-1)',
    'var(--v2-contribution-2)',
    'var(--v2-contribution-3)',
    'var(--v2-contribution-4)',
  ],
};

export function placeholderData(year: Year): Activity[] {
  if (year === 'last') {
    const end = new Date();
    end.setHours(0, 0, 0, 0);
    const start = new Date(end);
    start.setDate(start.getDate() - 364);
    return dateRangePlaceholder(start, end);
  }
  return dateRangePlaceholder(new Date(year, 0, 1), new Date(year, 11, 31));
}

function dateRangePlaceholder(start: Date, end: Date): Activity[] {
  const activities: Activity[] = [];
  const cur = new Date(start);
  cur.setHours(0, 0, 0, 0);
  const endMs = new Date(end).setHours(0, 0, 0, 0);
  while (cur.getTime() <= endMs) {
    const y = cur.getFullYear();
    const m = String(cur.getMonth() + 1).padStart(2, '0');
    const d = String(cur.getDate()).padStart(2, '0');
    activities.push({ date: `${y}-${m}-${d}`, count: 0, level: 0 });
    cur.setDate(cur.getDate() + 1);
  }
  return activities;
}
