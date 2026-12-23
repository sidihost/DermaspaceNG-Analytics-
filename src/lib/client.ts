import { AUTH_TOKEN } from './constants'; import { getItem, removeItem, setItem } from './storage';
export function getClientAuthToken(): string | null { return getItem(AUTH_TOKEN); }
export function setClientAuthToken(token: string): void { setItem(AUTH_TOKEN, token); }
export function removeClientAuthToken(): void { removeItem(AUTH_TOKEN); }
