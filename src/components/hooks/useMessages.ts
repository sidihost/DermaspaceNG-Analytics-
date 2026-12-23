'use client'; import { useIntl } from 'react-intl'; import { labels, messages } from '@/components/messages';
export function useMessages() {
  const intl = useIntl();
  const formatMessage = (d: any, v?: any) => !d ? '' : typeof d === 'string' ? d : (() => { try { return intl.formatMessage(d, v); } catch { return d.defaultMessage || d.id || ''; } })();
  const getErrorMessage = (e: any) => !e ? undefined : typeof e === 'string' ? e : e.code === 'incorrect-username-password' ? 'Incorrect username and/or password.' : e?.message || 'An error occurred.';
  return { formatMessage, labels, messages, getErrorMessage, FormattedMessage: intl.formatMessage };
}
