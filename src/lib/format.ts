
export function parseTime(val: number) {
  const days = ~~(val / 86400); const hours = ~~(val / 3600) - days * 24;
  const minutes = ~~(val / 60) - days * 1440 - hours * 60;
  const seconds = ~~val - days * 86400 - hours * 3600 - minutes * 60;
  return { days, hours, minutes, seconds, ms: (val - ~~val) * 1000 };
}
export function formatTime(val: number): string {
  const { hours, minutes, seconds } = parseTime(Math.max(0, val));
  return (hours > 0 ? hours + ':' : '') + (hours > 0 ? String(minutes).padStart(2, '0') : String(minutes)) + ':' + String(seconds).padStart(2, '0');
}
export function formatShortTime(val: number, formats: string[] = ['m', 's'], space = ''): string {
  const { days, hours, minutes, seconds, ms } = parseTime(Math.max(0, val));
  let t = '';
  if (days > 0 && formats.includes('d')) t += days + 'd' + space;
  if (hours > 0 && formats.includes('h')) t += hours + 'h' + space;
  if (minutes > 0 && formats.includes('m')) t += minutes + 'm' + space;
  if (seconds > 0 && formats.includes('s')) t += seconds + 's' + space;
  if (!t && ms > 0 && formats.includes('ms')) t += Math.round(ms) + 'ms';
  return t ? t.trim() : '0s';
}
export function formatNumber(n: string | number): string { return Number(n || 0).toFixed(0); }
export function formatLongNumber(value: number): string {
  const n = Number(value || 0);
  if (n >= 1e9) return (n / 1e9).toFixed(1).replace(/\.0$/, '') + 'b';
  if (n >= 1e6) return (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'm';
  if (n >= 1e4) return (n / 1e3).toFixed(1).replace(/\.0$/, '') + 'k';
  if (n >= 1e3) return (n / 1e3).toFixed(2).replace(/\.?0+$/, '') + 'k';
  return n.toLocaleString('en-US', { maximumFractionDigits: 2 });
}
export function formatLongCurrency(value: number, currency: string = 'USD'): string {
  const n = Number(value || 0);
  try { return new Intl.NumberFormat('en-US', { style: 'currency', currency, maximumFractionDigits: Math.abs(n) >= 1000 ? 0 : 2 }).format(n); }
  catch { return '$' + formatLongNumber(n); }
}
export function stringToColor(str: string): string {
  if (!str) return '#6b2d8b';
  let h = 0; for (let i = 0; i < str.length; i++) h = str.charCodeAt(i) + ((h << 5) - h);
  return 'hsl(' + (Math.abs(h) % 360) + ', 60%, 45%)';
}
