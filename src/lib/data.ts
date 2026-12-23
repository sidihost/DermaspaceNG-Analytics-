
export function objectToArray(obj: Record<string, any> = {}) { return Object.keys(obj).map(key => ({ key, value: obj[key] })); }
export function flattenJSON(eventData: Record<string, any>, keyMaps: any[] = []) {
  return objectToArray(eventData).map(({ key, value }) => ({ key, value, dataType: typeof value === 'number' ? 2 : typeof value === 'boolean' ? 3 : 1, ...(keyMaps.find(k => k.key === key) || {}) }));
}
