import { formatDate } from './date'; import { formatLongNumber } from './format';
export function renderNumberLabels(label: any): string { const n = Number(label); return Number.isFinite(n) ? formatLongNumber(n) : String(label); }
export function renderDateLabels(unit: string, locale = 'en-US') {
  return (label: any, index: number, values: any[]) => {
    const d = new Date(values?.[index]?.value ?? label); if (Number.isNaN(d.getTime())) return String(label);
    return formatDate(d, unit === 'minute' ? 'h:mm' : unit === 'hour' ? 'ha' : unit === 'month' ? 'MMM' : unit === 'year' ? 'yyyy' : 'MMM d', locale);
  };
}
