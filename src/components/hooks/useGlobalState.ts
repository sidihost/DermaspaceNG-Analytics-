'use client'; import { create } from 'zustand'; const gs = create<Record<string, any>>(() => ({}));
export function useGlobalState<T = any>(k: string, d?: T): [T, (v: T | ((p: T) => T)) => void] {
  const v = gs(s => k in s ? s[k] : d); return [v as T, x => gs.setState(s => ({ [k]: typeof x === 'function' ? (x as any)(s[k] ?? d) : x }))];
}
