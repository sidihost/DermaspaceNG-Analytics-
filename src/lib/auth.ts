import { secret } from './crypto'; import { createSecureToken, parseToken } from './jwt'; import redis from './redis';
export async function saveAuth(data: any): Promise<string> { if (redis.enabled) { const k = 'auth:' + data.userId + ':' + Date.now(); await redis.client.set(k, data); return k; } return createSecureToken(data, secret()); }
export async function checkAuth(request: Request) {
  const header = request.headers.get('authorization'); if (!header) return null;
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : header.trim(); if (!token) return null;
  const shareToken = request.headers.get('x-umami-share-token');
  const payload = parseToken(token, secret());
  if (!payload?.userId) return null;
  return { user: { id: payload.userId, username: payload.username || 'Dermaadmin', role: payload.role || 'admin', isAdmin: (payload.role || 'admin') === 'admin', teams: payload.teams || [] }, token, grant: payload.grant || [], shareToken: shareToken ? parseToken(shareToken, secret()) : null };
}
export async function createShareToken(websiteId: string) { return createSecureToken({ websiteId }, secret()); }
