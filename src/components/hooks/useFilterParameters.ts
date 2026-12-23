'use client'; import { useMemo } from 'react'; import { useNavigation } from './useNavigation';
const K = ['url','path','referrer','title','query','event','tag','browser','os','device','country','region','city','language','hostname','segment','cohort'];
export function useFilterParameters() { const { query } = useNavigation(); return useMemo(() => { const o: Record<string, string> = {}; K.forEach(k => { if (query?.[k]) o[k] = query[k]; }); return o; }, [query]); }
