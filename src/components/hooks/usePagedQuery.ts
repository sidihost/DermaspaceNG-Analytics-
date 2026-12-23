'use client'; import { useCallback, useState } from 'react'; import { useNavigation } from './useNavigation';
export function usePagedQuery<T = any>({ queryKey, queryFn, pageSize = 20 }: any) {
  const { query } = useNavigation(); const [params, setParams] = useState<any>({ page: Number(query?.page || 1), pageSize, search: query?.search || '', orderBy: query?.orderBy || '' });
  const result = queryFn ? queryFn(params) : { data: null, isLoading: false, isFetching: false, error: null };
  return { result: result?.data as any, params, setParams, setPage: useCallback((p: number) => setParams((x: any) => ({ ...x, page: p })), []), setSearch: useCallback((s: string) => setParams((x: any) => ({ ...x, search: s, page: 1 })), []), setOrderBy: useCallback((o: string) => setParams((x: any) => ({ ...x, orderBy: o })), []), query: result, ...result, queryKey };
}
