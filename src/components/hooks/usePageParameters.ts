'use client'; import { useNavigation } from './useNavigation';
export function usePageParameters() { const { query } = useNavigation(); return { page: Number(query?.page || 1), pageSize: Number(query?.pageSize || 20), orderBy: query?.orderBy || 'createdAt', sortDescending: query?.sortDescending === 'true', search: query?.search || '' }; }
