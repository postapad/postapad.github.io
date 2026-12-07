// Custom component strings, keyed by Astro.currentLocale ('en' | 'ko').
// Starlight's own UI strings are built in for ko.
export type Locale = 'en' | 'ko';

export const strings = {
  en: {
    openApp: 'Open the web app',
    licence: 'MIT licence',
    fonts: 'Fonts: Pretendard (SIL OFL)',
  },
  ko: {
    openApp: '웹 앱 열기',
    licence: 'MIT 라이선스',
    fonts: '글꼴: Pretendard (SIL OFL)',
  },
} satisfies Record<Locale, Record<string, string>>;

export function t(locale: Locale, key: keyof (typeof strings)['en']): string {
  return strings[locale][key];
}
