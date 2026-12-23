
export function getItem(key: string, session?: boolean): any {
  if (typeof window === 'undefined') return null;
  try {
    const raw = (session ? window.sessionStorage : window.localStorage).getItem(key);
    if (raw === null) return null;
    try { return JSON.parse(raw); } catch { return raw; }
  } catch { return null; }
}
export function setItem(key: string, value: any, session?: boolean): void {
  if (typeof window === 'undefined') return;
  try { (session ? window.sessionStorage : window.localStorage).setItem(key, typeof value === 'string' ? value : JSON.stringify(value)); } catch {}
}
export function removeItem(key: string, session?: boolean): void {
  if (typeof window === 'undefined') return;
  try { (session ? window.sessionStorage : window.localStorage).removeItem(key); } catch {}
}
