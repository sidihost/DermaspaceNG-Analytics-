'use client'; import { useParams, usePathname, useRouter, useSearchParams } from 'next/navigation'; import { useCallback, useMemo } from 'react'; import { buildUrl } from '@/lib/url';
export function useNavigation() {
  const router = useRouter(); const pathname = usePathname() || '/'; const searchParams = useSearchParams(); const params = useParams() as Record<string, string>;
  const teamId = params?.teamId || pathname.match(/\/teams\/([^/]+)/)?.[1] || null; const websiteId = params?.websiteId || null;
  const query = useMemo(() => { const o: Record<string, string> = {}; searchParams?.forEach((v, k) => { o[k] = v; }); return o; }, [searchParams]);
  const updateParams = useCallback((np: Record<string, any>) => { const m: any = { ...query, ...np }; Object.keys(m).forEach(k => { if (m[k] === undefined || m[k] === null || m[k] === '') delete m[k]; }); return buildUrl(pathname, m); }, [pathname, query]);
  const renderUrl = useCallback((p: string, qp: Record<string, any> | false = {}) => { const full = (teamId && !p.startsWith('/teams/') && !p.startsWith('/admin') ? '/teams/' + teamId : '') + p; return qp === false ? full : buildUrl(full, { ...query, ...qp }); }, [teamId, query]);
  return { router, pathname, searchParams, query, params, teamId, websiteId, updateParams, renderUrl };
}
