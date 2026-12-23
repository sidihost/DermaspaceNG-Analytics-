'use client'; import { useCallback } from 'react'; import { BROWSERS, OS_NAMES } from '@/lib/constants'; import { useCountryNames } from './useCountryNames'; import { useLanguageNames } from './useLanguageNames'; import { useMessages } from './useMessages'; import { useRegionNames } from './useRegionNames';
export function useFormat() {
  const { formatMessage, labels } = useMessages(); const { countryNames } = useCountryNames(); const { languageNames } = useLanguageNames(); const { getRegionName } = useRegionNames();
  const formatBrowser = useCallback((v: string) => BROWSERS[v] || v || formatMessage(labels.unknown), [formatMessage, labels]);
  const formatOS = useCallback((v: string) => OS_NAMES[v] || v || formatMessage(labels.unknown), [formatMessage, labels]);
  const formatDevice = useCallback((v: string) => v ? v[0].toUpperCase() + v.slice(1) : formatMessage(labels.unknown), [formatMessage, labels]);
  const formatCountry = useCallback((v: string) => countryNames?.[v] || v || formatMessage(labels.unknown), [countryNames, formatMessage, labels]);
  const formatRegion = useCallback((v: string) => getRegionName(v) || v || formatMessage(labels.unknown), [getRegionName, formatMessage, labels]);
  const formatLanguage = useCallback((v: string) => languageNames?.[v] || v || formatMessage(labels.unknown), [languageNames, formatMessage, labels]);
  const formatValue = useCallback((v: string, t: string) => t === 'browser' ? formatBrowser(v) : t === 'os' ? formatOS(v) : t === 'device' ? formatDevice(v) : t === 'country' ? formatCountry(v) : t === 'region' ? formatRegion(v) : t === 'language' ? formatLanguage(v) : v, [formatBrowser, formatOS, formatDevice, formatCountry, formatRegion, formatLanguage]);
  return { formatBrowser, formatOS, formatDevice, formatCountry, formatRegion, formatLanguage, formatValue };
}
