const store = new Map<string, any>();
const client = { get: async (k: string) => store.get(k) ?? null, set: async (k: string, v: any) => { store.set(k, v); return 'OK'; }, del: async (k: string) => store.delete(k), incr: async (k: string) => { const n = Number(store.get(k) || 0) + 1; store.set(k, n); return n; }, fetch: async (_k: string, fn: () => Promise<any>) => fn() };
export const redis = { enabled: false, client }; export default redis;
