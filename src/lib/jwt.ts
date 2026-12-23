
import jwt from 'jsonwebtoken';
export function createToken(payload: any, secret: string, options?: jwt.SignOptions): string { return jwt.sign(payload, secret, options); }
export function parseToken(token: string, secret: string): any { try { return jwt.verify(token, secret); } catch { return null; } }
export function createSecureToken(payload: any, secret: string, options?: jwt.SignOptions): string { return jwt.sign(payload, secret, { expiresIn: '30d', ...options }); }
export function parseSecureToken(token: string, secret: string): any { return parseToken(token, secret); }
