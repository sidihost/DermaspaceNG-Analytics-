import { generateTimeSeries } from '@/lib/date';
export type BreakdownParameters = any; export type FunnelParameters = any; export type RetentionParameters = any; export type UTMParameters = any;
const M: Record<string, Array<{ x: string; y: number }>> = {
  path: [{ x: '/', y: 1420 }, { x: '/services/facials', y: 785 }, { x: '/services/laser-treatment', y: 612 }, { x: '/book', y: 540 }, { x: '/about', y: 310 }, { x: '/contact', y: 245 }],
  url: [{ x: '/', y: 1420 }, { x: '/services/facials', y: 785 }, { x: '/services/laser-treatment', y: 612 }, { x: '/book', y: 540 }],
  referrer: [{ x: 'google.com', y: 890 }, { x: 'instagram.com', y: 615 }, { x: 'facebook.com', y: 320 }, { x: 'x.com', y: 142 }],
  browser: [{ x: 'chrome', y: 1120 }, { x: 'safari', y: 485 }, { x: 'edge-chromium', y: 145 }, { x: 'firefox', y: 92 }],
  os: [{ x: 'iOS', y: 740 }, { x: 'Android OS', y: 510 }, { x: 'Windows 10', y: 390 }, { x: 'Mac OS', y: 202 }],
  device: [{ x: 'mobile', y: 1190 }, { x: 'desktop', y: 580 }, { x: 'tablet', y: 72 }],
  country: [{ x: 'NG', y: 1420 }, { x: 'GB', y: 185 }, { x: 'US', y: 142 }, { x: 'CA', y: 58 }, { x: 'GH', y: 37 }],
  city: [{ x: 'Lagos', y: 980 }, { x: 'Abuja', y: 310 }, { x: 'London', y: 145 }, { x: 'Port Harcourt', y: 130 }],
  language: [{ x: 'en-US', y: 1180 }, { x: 'en-GB', y: 520 }, { x: 'fr-FR', y: 72 }],
  event: [{ x: 'book_consultation', y: 342 }, { x: 'view_treatment', y: 280 }, { x: 'whatsapp_click', y: 194 }, { x: 'newsletter_signup', y: 88 }],
  channel: [{ x: 'organicSearch', y: 890 }, { x: 'organicSocial', y: 615 }, { x: 'direct', y: 495 }, { x: 'referral', y: 190 }],
};
export const getActiveVisitors = async (_w: string) => ({ visitors: 12 });
export const getWebsiteDateRange = async (_w: string) => ({ startDate: new Date(Date.now() - 86400000 * 30), endDate: new Date() });
export const getWebsiteStats = async (_w: string, _f?: any) => ({ pageviews: 4280, visitors: 1842, visits: 2190, bounces: 690, totaltime: 184500, comparison: { pageviews: 3610, visitors: 1510, visits: 1820, bounces: 640, totaltime: 152000 } });
export const getPageviewStats = async (_w: string, f?: any) => generateTimeSeries([], f?.startDate ? new Date(f.startDate) : new Date(Date.now() - 86400000 * 6), f?.endDate ? new Date(f.endDate) : new Date(), f?.unit || 'day').map((pt, i) => ({ x: pt.x, y: Math.round(140 + Math.sin(i * 0.9) * 55 + (i % 3) * 28) }));
export const getSessionStats = async (_w: string, f?: any) => generateTimeSeries([], f?.startDate ? new Date(f.startDate) : new Date(Date.now() - 86400000 * 6), f?.endDate ? new Date(f.endDate) : new Date(), f?.unit || 'day').map((pt, i) => ({ x: pt.x, y: Math.round(75 + Math.cos(i * 0.8) * 30 + (i % 2) * 18) }));
export const getPageviewMetrics = async (_w: string, p: any = {}) => M[p.type || 'path'] || M.path;
export const getSessionMetrics = async (_w: string, p: any = {}) => M[p.type || 'browser'] || M.browser;
export const getChannelMetrics = async (_w: string, _p?: any) => M.channel;
export const getPageviewExpandedMetrics = async (w: string, p?: any) => (await getPageviewMetrics(w, p)).map(m => ({ ...m, pageviews: m.y, visitors: Math.round(m.y * 0.68), visits: Math.round(m.y * 0.78), bounces: Math.round(m.y * 0.25), totaltime: m.y * 42 }));
export const getSessionExpandedMetrics = async (w: string, p?: any) => (await getSessionMetrics(w, p)).map(m => ({ ...m, pageviews: Math.round(m.y * 1.8), visitors: m.y, visits: Math.round(m.y * 1.15), bounces: Math.round(m.y * 0.32), totaltime: m.y * 55 }));
export const getChannelExpandedMetrics = async (w: string, p?: any) => (await getChannelMetrics(w, p)).map(m => ({ ...m, pageviews: Math.round(m.y * 1.6), visitors: m.y, visits: Math.round(m.y * 1.2), bounces: Math.round(m.y * 0.28), totaltime: m.y * 48 }));
export const getWebsiteEvents = async (w: string, _f?: any) => ({ data: [{ id: 'evt-1', websiteId: w, sessionId: 'sess-1', createdAt: new Date(Date.now() - 120000).toISOString(), urlPath: '/services/facials', urlQuery: '', referrerDomain: 'instagram.com', eventType: 1, eventName: '', pageTitle: 'Facials', hasData: 0 }], count: 1, page: 1, pageSize: 20 });
export const getEventMetrics = async (_w: string, _f?: any) => M.event;
export const getEventStats = async (_w: string, _f?: any) => [];
export const getEventDataFields = async (_w: string, _f?: any) => [];
export const getEventDataProperties = async (_w: string, _f?: any) => [];
export const getEventDataStats = async (_w: string, _f?: any) => ({ events: 904, properties: 4, records: 1420 });
export const getEventDataValues = async (_w: string, _f?: any) => [];
export const getSessionData = async (_w: string, _s?: string) => [];
export const getSessionDataProperties = async (_w: string, _f?: any) => [];
export const getSessionDataValues = async (_w: string, _f?: any) => [];
export const getWebsiteSessions = async (w: string, _f?: any) => ({ data: [{ id: 'sess-1', websiteId: w, browser: 'chrome', os: 'iOS', device: 'mobile', country: 'NG', region: 'LA', city: 'Lagos', views: 4, visits: 2, firstAt: new Date(Date.now() - 3600000).toISOString(), lastAt: new Date(Date.now() - 60000).toISOString() }], count: 1, page: 1, pageSize: 20 });
export const getWebsiteSession = async (w: string, id: string) => ({ id, websiteId: w, browser: 'chrome', os: 'iOS', device: 'mobile', country: 'NG', region: 'LA', city: 'Lagos', views: 4, visits: 2, events: 1, totaltime: 240, firstAt: new Date(Date.now() - 3600000).toISOString(), lastAt: new Date(Date.now() - 60000).toISOString() });
export const getWebsiteSessionStats = async (_w: string, _f?: any) => ({ pageviews: 4280, visitors: 1842, visits: 2190, countries: 12, events: 904 });
export const getSessionActivity = async (_w: string, _s: string, _f?: any) => [];
export const getWeeklyTraffic = async (_w: string, _f?: any) => Array.from({ length: 7 }, () => Array.from({ length: 24 }, (_, h) => (h > 8 && h < 21 ? Math.floor(Math.random() * 20) + 5 : Math.floor(Math.random() * 4))));
export const getRealtimeData = async (_w: string, _f?: any) => ({ countries: { NG: 8, GB: 2, US: 2 }, urls: { '/': 5, '/services/facials': 4, '/book': 3 }, referrers: { 'instagram.com': 6, 'google.com': 4 }, events: [], series: [], totals: { views: 24, visitors: 12, events: 6, countries: 3 }, timestamp: Date.now() });
export const getValues = async (_w: string, _t: string, _f?: any) => [];
export const getBreakdown = async (_w: string, _p?: any) => [];
export const getFunnel = async (_w: string, _p?: any) => [];
export const getJourney = async (_w: string, _p?: any) => [];
export const getRetention = async (_w: string, _p?: any) => [];
export const getUTM = async (_w: string, _p?: any) => ({});
export const createSession = async (_d?: any) => ({ id: 'demo-session' });
export const saveEvent = async (_d?: any) => ({ ok: true });
export const saveSessionData = async (_d?: any) => ({ ok: true });
