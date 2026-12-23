import { getWebsite } from '@/queries/prisma'; export async function fetchWebsite(id: string) { return getWebsite(id); }
