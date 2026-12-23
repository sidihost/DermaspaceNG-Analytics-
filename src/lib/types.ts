
import type { UseQueryOptions } from '@tanstack/react-query';
export interface Filter { name: string; operator: string; value: string; }
export interface PageResult<T> { data: T[]; count: number; page: number; pageSize: number; orderBy?: string; }
export interface DateRange { startDate: Date; endDate: Date; unit: string; value: string; num?: number; offset?: number; label?: string; startDateCompare?: Date; endDateCompare?: Date; }
export interface Auth { user?: { id: string; username: string; role: string; isAdmin?: boolean; createdAt?: Date | string; teams?: any[]; }; grant?: any[]; token?: string; shareToken?: { websiteId: string }; }
export interface QueryFilters { startDate?: Date; endDate?: Date; unit?: string; timezone?: string; page?: number; pageSize?: number; orderBy?: string; sortDescending?: boolean; search?: string; filters?: Filter[]; [key: string]: any; }
export type ReactQueryOptions<TData = any, TError = Error, TSelect = TData> = Omit<UseQueryOptions<TData, TError, TSelect>, 'queryKey' | 'queryFn'>;
