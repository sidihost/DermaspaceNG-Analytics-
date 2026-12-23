import { ROLES } from '@/lib/constants';
import { uuid } from '@/lib/crypto';
import { getRandomChars } from '@/lib/generate';
import { hashPassword } from '@/lib/password';

const NOW = new Date();
const ADMIN_ID = '00000000-0000-4000-8000-000000000001';
const WEBSITE_ID = '11111111-1111-4000-8000-000000000001';
const TEAM_ID = '22222222-2222-4000-8000-000000000001';

const g = globalThis as any;
if (!g.__dermaDb) {
  g.__dermaDb = {
    users: [{ id: ADMIN_ID, username: 'Dermaadmin', password: hashPassword('Derma2025@@'), role: ROLES.admin, displayName: 'Dermaspace Admin', createdAt: NOW.toISOString(), updatedAt: NOW.toISOString(), isAdmin: true }],
    teams: [{ id: TEAM_ID, name: 'DermaspaceNG', accessCode: 'DERMA-TEAM', createdAt: NOW.toISOString(), updatedAt: NOW.toISOString() }],
    teamUsers: [{ id: '33333333-3333-4000-8000-000000000001', teamId: TEAM_ID, userId: ADMIN_ID, role: ROLES.teamOwner, createdAt: NOW.toISOString() }],
    websites: [{ id: WEBSITE_ID, name: 'DermaspaceNG Website', domain: 'dermaspace.ng', shareId: 'dermaspace-share', userId: ADMIN_ID, teamId: null, createdBy: ADMIN_ID, createdAt: new Date(Date.now() - 86400000 * 30).toISOString(), updatedAt: NOW.toISOString() }],
    links: [{ id: '44444444-4444-4000-8000-000000000001', name: 'Book Consultation', url: 'https://dermaspace.ng/book', slug: 'book-now', userId: ADMIN_ID, teamId: null, createdAt: new Date(Date.now() - 86400000 * 10).toISOString() }],
    pixels: [{ id: '55555555-5555-4000-8000-000000000001', name: 'Newsletter Open Pixel', slug: 'newsletter-open', userId: ADMIN_ID, teamId: null, createdAt: new Date(Date.now() - 86400000 * 7).toISOString() }],
    reports: [], segments: [],
  };
}
const db = g.__dermaDb;
function paginate<T>(items: T[], filters: Record<string, any> = {}) {
  const s = String(filters.search || '').toLowerCase();
  const filtered = s ? items.filter(i => JSON.stringify(i).toLowerCase().includes(s)) : items;
  const page = Number(filters.page || 1), pageSize = Number(filters.pageSize || 20);
  return { data: filtered.slice((page - 1) * pageSize, page * pageSize), count: filtered.length, page, pageSize, orderBy: filters.orderBy || 'createdAt' };
}
const strip = ({ password: _, ...r }: any) => r;
export const getUser = async (id: string, o?: { includePassword?: boolean }) => { const u = db.users.find((x: any) => x.id === id); return u ? (o?.includePassword ? { ...u } : strip(u)) : null; };
export const getUserByUsername = async (username: string, o?: { includePassword?: boolean }) => { const u = db.users.find((x: any) => x.username.toLowerCase() === username.toLowerCase()); return u ? (o?.includePassword ? { ...u } : strip(u)) : null; };
export const getUsers = async (f: any = {}) => paginate(db.users.map(strip), f);
export const createUser = async (d: any) => { const u = { id: d.id || uuid(), ...d, role: d.role || ROLES.user, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), isAdmin: (d.role || ROLES.user) === ROLES.admin }; db.users.push(u); return strip(u); };
export const updateUser = async (id: string, d: any) => { const i = db.users.findIndex((x: any) => x.id === id); if (i < 0) return null; db.users[i] = { ...db.users[i], ...d, updatedAt: new Date().toISOString() }; return strip(db.users[i]); };
export const deleteUser = async (id: string) => { db.users = db.users.filter((x: any) => x.id !== id); return { id }; };
export const getTeam = async (id: string) => db.teams.find((x: any) => x.id === id) || null;
export const findTeam = async (w: any) => db.teams.find((x: any) => Object.entries(w).every(([k, v]) => x[k] === v)) || null;
export const getTeams = async (f: any = {}) => paginate(db.teams.map((t: any) => ({ ...t, _count: { members: db.teamUsers.filter((tu: any) => tu.teamId === t.id).length, websites: db.websites.filter((w: any) => w.teamId === t.id).length } })), f);
export const getAllUserTeams = async (userId: string) => db.teamUsers.filter((tu: any) => tu.userId === userId).map((m: any) => { const t = db.teams.find((x: any) => x.id === m.teamId); return t ? { ...t, role: m.role, members: [m] } : null; }).filter(Boolean);
export const getUserTeams = async (userId: string, f: any = {}) => paginate(await getAllUserTeams(userId), f);
export const createTeam = async (d: any, userId?: string) => { const t = { id: d.id || uuid(), name: d.name, accessCode: d.accessCode || 'team_' + getRandomChars(8), createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }; db.teams.push(t); if (userId) db.teamUsers.push({ id: uuid(), teamId: t.id, userId, role: ROLES.teamOwner, createdAt: new Date().toISOString() }); return t; };
export const updateTeam = async (id: string, d: any) => { const i = db.teams.findIndex((x: any) => x.id === id); if (i < 0) return null; db.teams[i] = { ...db.teams[i], ...d, updatedAt: new Date().toISOString() }; return db.teams[i]; };
export const deleteTeam = async (id: string) => { db.teams = db.teams.filter((x: any) => x.id !== id); db.teamUsers = db.teamUsers.filter((x: any) => x.teamId !== id); return { id }; };
export const getTeamUser = async (teamId: string, userId: string) => db.teamUsers.find((tu: any) => tu.teamId === teamId && tu.userId === userId) || null;
export const getTeamUsers = async (teamId: string, f: any = {}) => paginate(db.teamUsers.filter((tu: any) => tu.teamId === teamId).map((tu: any) => { const u = db.users.find((x: any) => x.id === tu.userId); return { ...tu, user: u ? { id: u.id, username: u.username, role: u.role } : null }; }), f);
export const createTeamUser = async (userId: string, teamId: string, role: string) => { const r = { id: uuid(), userId, teamId, role, createdAt: new Date().toISOString() }; db.teamUsers.push(r); return r; };
export const updateTeamUser = async (id: string, d: any) => { const i = db.teamUsers.findIndex((x: any) => x.id === id); if (i < 0) return null; db.teamUsers[i] = { ...db.teamUsers[i], ...d }; return db.teamUsers[i]; };
export const deleteTeamUser = async (teamId: string, userId: string) => { db.teamUsers = db.teamUsers.filter((tu: any) => !(tu.teamId === teamId && tu.userId === userId)); return { teamId, userId }; };
export const getWebsite = async (id: string) => db.websites.find((x: any) => x.id === id) || null;
export const getSharedWebsite = async (shareId: string) => db.websites.find((x: any) => x.shareId === shareId) || null;
export const getWebsites = async (f: any = {}) => paginate(db.websites, f);
export const getWebsiteCount = async (userId?: string) => userId ? db.websites.filter((w: any) => w.userId === userId).length : db.websites.length;
export const getUserWebsites = async (userId: string, f: any = {}) => paginate(db.websites.filter((w: any) => w.userId === userId || w.createdBy === userId), f);
export const getAllUserWebsitesIncludingTeamOwner = async (_u: string, f: any = {}) => paginate(db.websites, f);
export const getTeamWebsites = async (teamId: string, f: any = {}) => paginate(db.websites.filter((w: any) => w.teamId === teamId), f);
export const createWebsite = async (d: any) => { const w = { id: d.id || uuid(), name: d.name, domain: d.domain, shareId: d.shareId ?? null, userId: d.userId ?? null, teamId: d.teamId ?? null, createdBy: d.createdBy || ADMIN_ID, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }; db.websites.push(w); return w; };
export const updateWebsite = async (id: string, d: any) => { const i = db.websites.findIndex((x: any) => x.id === id); if (i < 0) return null; db.websites[i] = { ...db.websites[i], ...d, updatedAt: new Date().toISOString() }; return db.websites[i]; };
export const deleteWebsite = async (id: string) => { db.websites = db.websites.filter((x: any) => x.id !== id); return { id }; };
export const resetWebsite = async (id: string) => updateWebsite(id, { resetAt: new Date().toISOString() });
export const getLink = async (id: string) => db.links.find((x: any) => x.id === id) || null;
export const findLink = async (w: any) => db.links.find((x: any) => Object.entries(w).every(([k, v]) => x[k] === v)) || null;
export const getUserLinks = async (u: string, f: any = {}) => paginate(db.links.filter((x: any) => x.userId === u), f);
export const getTeamLinks = async (t: string, f: any = {}) => paginate(db.links.filter((x: any) => x.teamId === t), f);
export const createLink = async (d: any) => { const l = { id: d.id || uuid(), ...d, createdAt: new Date().toISOString() }; db.links.push(l); return l; };
export const updateLink = async (id: string, d: any) => { const i = db.links.findIndex((x: any) => x.id === id); if (i < 0) return null; db.links[i] = { ...db.links[i], ...d, updatedAt: new Date().toISOString() }; return db.links[i]; };
export const deleteLink = async (id: string) => { db.links = db.links.filter((x: any) => x.id !== id); return { id }; };
export const getPixel = async (id: string) => db.pixels.find((x: any) => x.id === id) || null;
export const findPixel = async (w: any) => db.pixels.find((x: any) => Object.entries(w).every(([k, v]) => x[k] === v)) || null;
export const getUserPixels = async (u: string, f: any = {}) => paginate(db.pixels.filter((x: any) => x.userId === u), f);
export const getTeamPixels = async (t: string, f: any = {}) => paginate(db.pixels.filter((x: any) => x.teamId === t), f);
export const createPixel = async (d: any) => { const p = { id: d.id || uuid(), ...d, createdAt: new Date().toISOString() }; db.pixels.push(p); return p; };
export const updatePixel = async (id: string, d: any) => { const i = db.pixels.findIndex((x: any) => x.id === id); if (i < 0) return null; db.pixels[i] = { ...db.pixels[i], ...d, updatedAt: new Date().toISOString() }; return db.pixels[i]; };
export const deletePixel = async (id: string) => { db.pixels = db.pixels.filter((x: any) => x.id !== id); return { id }; };
export const getReport = async (id: string) => db.reports.find((x: any) => x.id === id) || null;
export const getReports = async (f: any = {}) => paginate(f.websiteId ? db.reports.filter((r: any) => r.websiteId === f.websiteId) : db.reports, f);
export const createReport = async (d: any) => { const r = { id: d.id || uuid(), ...d, createdAt: new Date().toISOString() }; db.reports.push(r); return r; };
export const updateReport = async (id: string, d: any) => { const i = db.reports.findIndex((x: any) => x.id === id); if (i < 0) return null; db.reports[i] = { ...db.reports[i], ...d, updatedAt: new Date().toISOString() }; return db.reports[i]; };
export const deleteReport = async (id: string) => { db.reports = db.reports.filter((x: any) => x.id !== id); return { id }; };
export const getSegment = async (id: string) => db.segments.find((x: any) => x.id === id) || null;
export const getWebsiteSegments = async (w: string, type?: string, f: any = {}) => paginate(db.segments.filter((s: any) => s.websiteId === w && (!type || s.type === type)), f);
export const createSegment = async (d: any) => { const s = { id: d.id || uuid(), ...d, createdAt: new Date().toISOString() }; db.segments.push(s); return s; };
export const updateSegment = async (id: string, d: any) => { const i = db.segments.findIndex((x: any) => x.id === id); if (i < 0) return null; db.segments[i] = { ...db.segments[i], ...d, updatedAt: new Date().toISOString() }; return db.segments[i]; };
export const deleteSegment = async (id: string) => { db.segments = db.segments.filter((x: any) => x.id !== id); return { id }; };
