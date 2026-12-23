'use client'; import { useCallback } from 'react'; import { create } from 'zustand'; const ms = create<Record<string, number>>(() => ({}));
export function useModified(key?: string) { const modified = ms(s => key ? s[key] || 0 : 0); const touch = useCallback((k?: string) => ms.setState({ [k || key || 'global']: Date.now() }), [key]); return { modified, touch }; }
