'use client'; import { useEffect, useState } from 'react'; import { DEFAULT_LOCALE } from '@/lib/constants'; import { languages } from '@/lib/lang'; import store, { setLocale } from '@/store/app';
const cache: Record<string, any> = { 'en-US': {} };
export function useLocale() {
  const locale = store(s => s.locale) || DEFAULT_LOCALE; const [messages, setMessages] = useState<Record<string, any>>(cache);
  useEffect(() => { let a = true; if (cache[locale] && Object.keys(cache[locale]).length) { setMessages({ ...cache }); return; }
    fetch((process.env.basePath || '') + '/intl/messages/' + locale + '.json').then(r => r.ok ? r.json() : {}).then(d => { if (!a) return; cache[locale] = d || {}; setMessages({ ...cache }); }).catch(() => {}); return () => { a = false; };
  }, [locale]);
  return { locale, saveLocale: setLocale, messages, dir: languages[locale]?.dir || 'ltr' };
}
