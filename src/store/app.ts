import { create } from 'zustand'; import { DATE_RANGE_CONFIG, DEFAULT_DATE_RANGE_VALUE, DEFAULT_LOCALE, DEFAULT_THEME, LOCALE_CONFIG, THEME_CONFIG, TIMEZONE_CONFIG } from '@/lib/constants'; import { getTimezone } from '@/lib/date'; import { getItem, setItem } from '@/lib/storage';
export interface AppState { locale: string; theme: string; timezone: string; dateRangeValue: string; shareToken: any; user: any; config: any; }
export const store = create<AppState>(() => ({ locale: getItem(LOCALE_CONFIG) || DEFAULT_LOCALE, theme: getItem(THEME_CONFIG) || DEFAULT_THEME, timezone: getItem(TIMEZONE_CONFIG) || getTimezone(), dateRangeValue: getItem(DATE_RANGE_CONFIG) || DEFAULT_DATE_RANGE_VALUE, shareToken: null, user: null, config: null }));
export function setLocale(locale: string) { setItem(LOCALE_CONFIG, locale); store.setState({ locale }); }
export function setTheme(theme: string) { setItem(THEME_CONFIG, theme); store.setState({ theme }); }
export function setTimezone(timezone: string) { setItem(TIMEZONE_CONFIG, timezone); store.setState({ timezone }); }
export function setDateRangeValue(dateRangeValue: string) { setItem(DATE_RANGE_CONFIG, dateRangeValue); store.setState({ dateRangeValue }); }
export function setShareToken(shareToken: any) { store.setState({ shareToken }); }
export function setUser(user: any) { store.setState({ user }); }
export function setConfig(config: any) { store.setState({ config }); }
export default store;
