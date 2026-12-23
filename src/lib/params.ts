import type { Filter } from './types';
export const OPERATORS: Record<string, string> = { equals: 'eq', notEquals: 'neq', set: 's', notSet: 'ns', contains: 'c', doesNotContain: 'dnc', true: 't', false: 'f', greaterThan: 'gt', lessThan: 'lt', greaterThanEquals: 'gte', lessThanEquals: 'lte', before: 'bf', after: 'af' };
export function isSearchOperator(v: string): boolean { return ['c', 'dnc', 'contains', 'doesNotContain'].includes(v); }
export function filtersObjectToArray(filters: Record<string, any> = {}): Filter[] { return Object.entries(filters).filter(([, v]) => v !== undefined && v !== null && v !== '').map(([name, value]) => ({ name, operator: 'eq', value: String(value) })); }
