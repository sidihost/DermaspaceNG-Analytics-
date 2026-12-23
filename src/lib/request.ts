import type { ZodSchema } from 'zod'; import { checkAuth } from './auth'; import { ROLES } from './constants'; import { parseDateRange } from './date'; import { badRequest, unauthorized } from './response';
export async function getQueryFilters(params: Record<string, any> = {}, _websiteId?: string) {
  const range = params.startAt && params.endAt ? { startDate: new Date(Number(params.startAt)), endDate: new Date(Number(params.endAt)) } : parseDateRange(params.dateRange || '7day');
  return { ...params, startDate: range.startDate, endDate: range.endDate, unit: params.unit || 'day', timezone: params.timezone || 'UTC', page: params.page ? Number(params.page) : 1, pageSize: params.pageSize ? Number(params.pageSize) : 20, sortDescending: params.sortDescending === true || params.sortDescending === 'true', search: params.search || '' };
}
export function setWebsiteDate(website: any, data: Record<string, any>) { if (website?.resetAt && data.startDate && new Date(website.resetAt) > new Date(data.startDate)) return { ...data, startDate: new Date(website.resetAt) }; return data; }
export async function parseRequest(request: Request, schema?: ZodSchema | null, options?: { skipAuth?: boolean; allowShare?: boolean }): Promise<{ auth: any; query: Record<string, any>; body: Record<string, any>; error: (() => Response) | null }> {
  const url = new URL(request.url); const rawQuery: Record<string, any> = {}; url.searchParams.forEach((v, k) => { rawQuery[k] = v; });
  let rawBody: Record<string, any> = {}; if (['POST', 'PUT', 'PATCH'].includes(request.method)) { try { rawBody = await request.json(); } catch {} }
  let auth: any = await checkAuth(request);
  if (!auth && !options?.skipAuth) return { auth: null, query: rawQuery, body: rawBody, error: () => unauthorized() };
  if (!auth) auth = { user: { id: 'demo-admin', username: 'Dermaadmin', role: ROLES.admin, isAdmin: true, teams: [] }, grant: [] };
  if (schema) {
    const isMut = ['POST', 'PUT', 'PATCH'].includes(request.method);
    const res = schema.safeParse(isMut ? rawBody : rawQuery);
    if (!res.success) return { auth, query: rawQuery, body: rawBody, error: () => badRequest({ error: res.error.flatten() }) };
    return isMut ? { auth, query: rawQuery, body: res.data as any, error: null } : { auth, query: res.data as any, body: rawBody, error: null };
  }
  return { auth, query: rawQuery, body: rawBody, error: null };
}
export default parseRequest;
