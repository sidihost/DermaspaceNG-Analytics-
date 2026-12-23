'use client'; import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'; import { useCallback } from 'react'; import { getClientAuthToken } from '@/lib/client'; import { buildUrl } from '@/lib/url'; import store from '@/store/app';
const BASE = process.env.basePath || '';
async function req(method: string, path: string, params?: any, body?: any) {
  const token = getClientAuthToken(); const st = store.getState().shareToken?.token;
  const headers: Record<string, string> = { Accept: 'application/json' };
  if (token) headers.Authorization = 'Bearer ' + token; if (st) headers['x-umami-share-token'] = st; if (body !== undefined) headers['Content-Type'] = 'application/json';
  const res = await fetch(BASE + '/api' + buildUrl(path, params), { method, headers, body: body !== undefined ? JSON.stringify(body) : undefined });
  if (!res.ok) { let b: any = null; try { b = await res.json(); } catch {} const e: any = new Error(b?.error?.message || b?.message || 'HTTP ' + res.status); e.status = res.status; e.code = b?.code || b?.error?.code; throw e; }
  const txt = await res.text(); return txt ? JSON.parse(txt) : null;
}
export function useApi() {
  return { get: useCallback((u: string, p?: any) => req('GET', u, p), []), post: useCallback((u: string, d?: any, p?: any) => req('POST', u, p, d), []), put: useCallback((u: string, d?: any, p?: any) => req('PUT', u, p, d), []), del: useCallback((u: string, p?: any) => req('DELETE', u, p), []), useQuery, useMutation, useQueryClient };
}
