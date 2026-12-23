
export function getThemeColors(theme: string = 'light') {
  const isDark = theme === 'dark';
  return {
    theme: { primary: isDark ? '#a864cc' : '#6b2d8b', gray50: isDark ? '#18181b' : '#f9fafb', gray75: isDark ? '#202024' : '#f3f4f6', gray100: isDark ? '#27272a' : '#e5e7eb', gray200: isDark ? '#3f3f46' : '#d1d5db', gray300: isDark ? '#52525b' : '#9ca3af', gray400: isDark ? '#71717a' : '#6b7280', gray500: isDark ? '#a1a1aa' : '#6b7280', gray600: isDark ? '#d4d4d8' : '#4b5563', gray700: isDark ? '#e4e4e7' : '#374151', gray800: isDark ? '#f4f4f5' : '#1f2937', gray900: isDark ? '#fafafa' : '#111827' },
    chart: {
      text: isDark ? '#a1a1aa' : '#6b7280',
      line: isDark ? '#2f2f35' : '#e5e7eb',
      views: { hoverBackgroundColor: isDark ? 'rgba(168, 100, 204, 0.7)' : 'rgba(107, 45, 139, 0.7)', backgroundColor: isDark ? 'rgba(168, 100, 204, 0.45)' : 'rgba(107, 45, 139, 0.4)', borderColor: isDark ? '#a864cc' : '#6b2d8b', hoverBorderColor: isDark ? '#b87dd6' : '#582473' },
      visitors: { hoverBackgroundColor: 'rgba(38, 128, 235, 0.85)', backgroundColor: 'rgba(38, 128, 235, 0.65)', borderColor: '#2680eb', hoverBorderColor: '#1d68c4' },
    },
    map: { baseColor: isDark ? '#27272a' : '#e9edf2', fillColor: isDark ? '#a864cc' : '#6b2d8b', strokeColor: isDark ? '#3f3f46' : '#d1d5db', hoverColor: isDark ? '#b87dd6' : '#582473' },
  };
}
