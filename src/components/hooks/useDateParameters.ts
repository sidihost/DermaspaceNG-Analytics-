'use client'; import { useDateRange } from './useDateRange'; import { useTimezone } from './useTimezone';
export function useDateParameters() { const { dateRange } = useDateRange(); const { timezone } = useTimezone(); return { startAt: dateRange.startDate.getTime(), endAt: dateRange.endDate.getTime(), unit: dateRange.unit, timezone, dateRange }; }
