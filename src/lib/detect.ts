import { browserName, detectOS } from 'detect-browser';
export function getClientInfo(request: Request, payload?: any) {
  const userAgent = request.headers.get('user-agent') || '';
  return { userAgent, browser: browserName(userAgent) || 'unknown', os: detectOS(userAgent) || 'unknown', ip: request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || '127.0.0.1', country: request.headers.get('cf-ipcountry') || payload?.country || 'NG', region: request.headers.get('cf-region-code') || payload?.region || '', city: request.headers.get('cf-ipcity') || payload?.city || '', device: /mobile|android|iphone|ipad/i.test(userAgent) ? 'mobile' : 'desktop' };
}
export function hasBlockedIp(_ip?: string | null): boolean { return false; }
