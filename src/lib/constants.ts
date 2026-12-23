
export const CURRENT_VERSION = process.env.currentVersion || '1.0.0';
export const DEFAULT_LOCALE = process.env.defaultLocale || 'en-US';
export const DEFAULT_THEME = 'light';
export const DEFAULT_ANIMATION_DURATION = 300;
export const DEFAULT_DATE_RANGE_VALUE = '24hour';
export const DEFAULT_PAGE_SIZE = 20;
export const AUTH_TOKEN = 'umami.auth';
export const DATE_RANGE_CONFIG = 'umami.date-range';
export const LAST_TEAM_CONFIG = 'umami.last-team';
export const LOCALE_CONFIG = 'umami.locale';
export const THEME_CONFIG = 'umami.theme';
export const TIMEZONE_CONFIG = 'umami.timezone';
export const VERSION_CHECK = 'umami.version-check';
export const REPO_URL = 'https://github.com/sidihost/DermaspaceNG-Analytics-';
export const UPDATES_URL = 'https://api.umami.is/v1/updates';
export const TELEMETRY_PIXEL = 'https://i.umami.is/a.png';
export const FAVICON_URL = 'https://icons.duckduckgo.com/ip3/{{domain}}.ico';
export const LINKS_URL = '';
export const PIXELS_URL = '';
export const ROLES = { admin: 'admin', user: 'user', viewOnly: 'view-only', teamOwner: 'team-owner', teamManager: 'team-manager', teamMember: 'team-member', teamViewOnly: 'team-view-only' } as const;
export const EVENT_TYPE = { pageView: 1, customEvent: 2 } as const;
export const COLLECTION_TYPE = { event: 'event', identify: 'identify' } as const;
export const DATA_TYPES = { 1: 'string', 2: 'number', 3: 'boolean', 4: 'date', 5: 'array' } as const;
export const DATA_TYPE = { string: 1, number: 2, boolean: 3, date: 4, array: 5 } as const;
export const DOMAIN_REGEX = /^(localhost(:[1-9]\d{0,4})?|([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(:[1-9]\d{0,4})?)$/;
export const CHART_COLORS = ['#6b2d8b', '#2680eb', '#e34850', '#4b9b4b', '#f29423', '#9c59b6', '#14b8a6', '#6366f1', '#f59e0b', '#ec4899'];
export const UTM_PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
export const GROUPED_DOMAINS = [
  { name: 'Google', domain: 'google.com', match: 'google.' },
  { name: 'Facebook', domain: 'facebook.com', match: 'facebook.' },
  { name: 'Instagram', domain: 'instagram.com', match: 'instagram.' },
  { name: 'X (Twitter)', domain: 'x.com', match: ['twitter.', 't.co', 'x.com'] },
  { name: 'LinkedIn', domain: 'linkedin.com', match: 'linkedin.' },
  { name: 'YouTube', domain: 'youtube.com', match: 'youtube.' },
  { name: 'Bing', domain: 'bing.com', match: 'bing.' },
  { name: 'DuckDuckGo', domain: 'duckduckgo.com', match: 'duckduckgo.' },
];
export const BROWSERS: Record<string, string> = { chrome: 'Chrome', crios: 'Chrome (iOS)', safari: 'Safari', ios: 'Safari (iOS)', firefox: 'Firefox', fxios: 'Firefox (iOS)', edge: 'Edge', 'edge-chromium': 'Edge', 'edge-ios': 'Edge (iOS)', opera: 'Opera', 'opera-mini': 'Opera Mini', brave: 'Brave', samsung: 'Samsung Browser', android: 'Android Browser', ie: 'Internet Explorer', yandexbrowser: 'Yandex', unknown: 'Unknown' };
export const OS_NAMES: Record<string, string> = { 'Windows 10': 'Windows 10', 'Windows 11': 'Windows 11', 'Mac OS': 'macOS', iOS: 'iOS', Android: 'Android', 'Android OS': 'Android', Linux: 'Linux', 'Chrome OS': 'Chrome OS', Ubuntu: 'Ubuntu', unknown: 'Unknown' };
export const FILTER_COLUMNS: Record<string, string> = { url: 'url', path: 'path', referrer: 'referrer', title: 'title', query: 'query', event: 'event', tag: 'tag', browser: 'browser', os: 'os', device: 'device', country: 'country', region: 'region', city: 'city', language: 'language', hostname: 'hostname', distinctId: 'distinctId' };
