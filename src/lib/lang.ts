
export const languages: Record<string, { label: string; dateLocale?: string; dir?: 'ltr' | 'rtl' }> = {
  'en-US': { label: 'English (US)' }, 'en-GB': { label: 'English (UK)' }, 'es-ES': { label: 'Español' },
  'fr-FR': { label: 'Français' }, 'de-DE': { label: 'Deutsch' }, 'it-IT': { label: 'Italiano' },
  'pt-BR': { label: 'Português (BR)' }, 'nl-NL': { label: 'Nederlands' }, 'ja-JP': { label: '日本語' },
  'zh-CN': { label: '中文 (简体)' }, 'ko-KR': { label: '한국어' }, 'ar-SA': { label: 'العربية', dir: 'rtl' },
  'he-IL': { label: 'עברית', dir: 'rtl' }, 'fa-IR': { label: 'فارسی', dir: 'rtl' },
};
