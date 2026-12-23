'use client'; import { useCallback } from 'react'; export function useRegionNames() { return { getRegionName: useCallback((c: string) => c || 'Unknown', []) }; }
