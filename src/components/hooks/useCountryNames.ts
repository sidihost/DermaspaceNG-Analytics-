'use client'; import { useEffect, useState } from 'react';
const FB: Record<string, string> = { NG: 'Nigeria', US: 'United States', GB: 'United Kingdom', CA: 'Canada', GH: 'Ghana', ZA: 'South Africa' };
export function useCountryNames(l = 'en-US') { const [countryNames, set] = useState(FB); useEffect(() => { fetch((process.env.basePath || '') + '/intl/country/' + l + '.json').then(r => r.ok ? r.json() : FB).then(d => set({ ...FB, ...d })).catch(() => {}); }, [l]); return { countryNames }; }
