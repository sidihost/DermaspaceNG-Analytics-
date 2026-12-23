
import crypto from 'node:crypto';
import { v4, v5 } from 'uuid';
const FALLBACK_SECRET = 'dermaspaceng-analytics-local-secret-change-in-production';
export function secret(): string { return process.env.APP_SECRET || process.env.DATABASE_URL || FALLBACK_SECRET; }
export function hash(...args: string[]): string { return crypto.createHash('sha512').update(args.join('')).digest('hex'); }
export function md5(...args: string[]): string { return crypto.createHash('md5').update(args.join('')).digest('hex'); }
export function uuid(...args: any[]): string { return args.length ? v5(args.join(''), v5(secret(), v5.DNS)) : v4(); }
export function salt(): string { return hash(secret(), new Date().toISOString().slice(0, 7)); }
