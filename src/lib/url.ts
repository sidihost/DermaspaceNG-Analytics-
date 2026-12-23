
export function isValidUrl(url: string): boolean { try { return ['http:', 'https:'].includes(new URL(url).protocol); } catch { return false; } }
export function safeDecodeURI(s?: string | null): string { if (!s) return ''; try { return decodeURI(s); } catch { return s; } }
export function safeDecodeURIComponent(s?: string | null): string { if (!s) return ''; try { return decodeURIComponent(s); } catch { return s; } }
export function buildUrl(url: string, params: Record<string, any> = {}): string {
  const qs = Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== '').map(([k, v]) => encodeURIComponent(k) + '=' + encodeURIComponent(String(v))).join('&');
  return qs ? url + '?' + qs : url;
}
