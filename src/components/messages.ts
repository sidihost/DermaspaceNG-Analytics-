const humanize = (k: string) => k.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/[-_]+/g, ' ').replace(/^./, c => c.toUpperCase());
const mk = (): Record<string, { id: string; defaultMessage: string }> => new Proxy({}, { get: (t: any, p: string) => typeof p !== 'string' ? undefined : (t[p] || (t[p] = { id: p, defaultMessage: humanize(p) })) });
export const labels = mk(); export const messages = mk(); export default messages;
