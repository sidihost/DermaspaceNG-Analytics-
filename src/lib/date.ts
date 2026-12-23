
import { addDays, addHours, addMinutes, addMonths, addYears, endOfDay, endOfHour, endOfMonth, endOfWeek, endOfYear, format, isValid, startOfDay, startOfHour, startOfMinute, startOfMonth, startOfWeek, startOfYear, subDays, subHours, subMonths, subYears } from 'date-fns';
export const DATE_FORMATS: Record<string, string> = { minute: 'h:mm a', hour: 'h a', day: 'MMM d', month: 'MMM yyyy', year: 'yyyy' };
export function getTimezone(): string { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch { return 'UTC'; } }
export function isInvalidDate(date: any): boolean { if (!date) return true; return !isValid(date instanceof Date ? date : new Date(date)); }
export function formatDate(date: Date | string | number, str = 'PP', _locale?: string): string {
  const d = date instanceof Date ? date : new Date(date);
  if (!isValid(d)) return '';
  try { return format(d, str); } catch { return d.toLocaleDateString('en-US'); }
}
export function getDateUnit(startDate: Date, endDate: Date): string {
  const diffHours = Math.abs(endDate.getTime() - startDate.getTime()) / 3600000;
  if (diffHours <= 2) return 'minute'; if (diffHours <= 48) return 'hour'; if (diffHours <= 2160) return 'day'; if (diffHours <= 17520) return 'month'; return 'year';
}
export function parseDateRange(value: string = '24hour') {
  const now = new Date(); const v = String(value || '24hour');
  if (v.startsWith('range:')) {
    const [, start, end] = v.split(':'); const s = new Date(Number(start)); const e = new Date(Number(end));
    return { value: v, startDate: isValid(s) ? s : subHours(now, 24), endDate: isValid(e) ? e : now, unit: getDateUnit(s, e), num: 1 };
  }
  switch (v) {
    case '0day': case 'today': return { value: v, startDate: startOfDay(now), endDate: endOfDay(now), unit: 'hour', num: 1 };
    case '1day': return { value: v, startDate: subHours(now, 24), endDate: now, unit: 'hour', num: 24 };
    case '7day': return { value: v, startDate: startOfDay(subDays(now, 6)), endDate: endOfDay(now), unit: 'day', num: 7 };
    case '30day': return { value: v, startDate: startOfDay(subDays(now, 29)), endDate: endOfDay(now), unit: 'day', num: 30 };
    case '90day': return { value: v, startDate: startOfDay(subDays(now, 89)), endDate: endOfDay(now), unit: 'day', num: 90 };
    case '0week': return { value: v, startDate: startOfWeek(now), endDate: endOfWeek(now), unit: 'day', num: 1 };
    case '0month': return { value: v, startDate: startOfMonth(now), endDate: endOfMonth(now), unit: 'day', num: 1 };
    case '0year': return { value: v, startDate: startOfYear(now), endDate: endOfYear(now), unit: 'month', num: 1 };
    case '6month': return { value: v, startDate: startOfMonth(subMonths(now, 5)), endDate: endOfMonth(now), unit: 'month', num: 6 };
    case '12month': return { value: v, startDate: startOfMonth(subMonths(now, 11)), endDate: endOfMonth(now), unit: 'month', num: 12 };
    case 'all': return { value: v, startDate: subYears(now, 1), endDate: now, unit: 'month', num: 1 };
    default: return { value: '24hour', startDate: startOfHour(subHours(now, 23)), endDate: endOfHour(now), unit: 'hour', num: 24 };
  }
}
export function generateTimeSeries<T extends { x: string | Date; y?: number }>(data: T[], minDate: Date, maxDate: Date, unit: string, _timezone?: string) {
  const map = new Map<string, number>();
  for (const item of data || []) { const d = new Date(item.x); if (isValid(d)) map.set(d.toISOString(), Number(item.y || 0)); }
  const out: Array<{ x: string; y: number }> = [];
  let cursor = unit === 'minute' ? startOfMinute(minDate) : unit === 'hour' ? startOfHour(minDate) : unit === 'month' ? startOfMonth(minDate) : unit === 'year' ? startOfYear(minDate) : startOfDay(minDate);
  const end = maxDate.getTime(); let guard = 0;
  while (cursor.getTime() <= end && guard++ < 400) {
    const key = cursor.toISOString(); out.push({ x: key, y: map.get(key) ?? 0 });
    cursor = unit === 'minute' ? addMinutes(cursor, 1) : unit === 'hour' ? addHours(cursor, 1) : unit === 'month' ? addMonths(cursor, 1) : unit === 'year' ? addYears(cursor, 1) : addDays(cursor, 1);
  }
  return out;
}
