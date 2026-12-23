'use client'; import { useEffect } from 'react'; import store, { setConfig } from '@/store/app'; import { useApi } from './useApi';
export function useConfig() {
  const config = store(s => s.config); const { get, useQuery } = useApi();
  const { data } = useQuery({ queryKey: ['config'], queryFn: () => get('/config'), staleTime: Infinity, enabled: !config });
  useEffect(() => { if (data && !config) setConfig(data); }, [data, config]);
  return config || data || { cloudMode: false, privateMode: false, telemetryDisabled: true, updatesDisabled: true };
}
