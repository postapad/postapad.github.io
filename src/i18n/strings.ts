// Custom component strings, keyed by Astro.currentLocale ('en' | 'ko').
// Starlight's own UI strings are built in for ko.
export type Locale = 'en' | 'ko';

export const strings = {
  en: {
    openApp: 'Open the web app',
    licence: 'MIT licence',
    fonts: 'Fonts: Pretendard (SIL OFL)',
    dlNoInstall: 'No install needed:',
    dlOpenWebApp: 'open the web app',
    dlLatest: 'Latest version:',
    dlColFor: 'For',
    dlColFile: 'File',
    dlColSize: 'Size',
    dlChecksums: 'Checksums (SHA256SUMS.txt)',
    dlAllReleases: 'All releases',
    dlFallbackBefore: 'Download the newest version from the',
    dlFallbackLink: 'Releases page',
    dlNotSigned: 'Not signed yet: your system warns you the first time. See',
    dlDesktopLink: 'Install the desktop app',
  },
  ko: {
    openApp: '웹 앱 열기',
    licence: 'MIT 라이선스',
    fonts: '글꼴: Pretendard (SIL OFL)',
    dlNoInstall: '설치 없이 바로 쓸 수 있습니다.',
    dlOpenWebApp: '웹 앱 열기',
    dlLatest: '최신 버전:',
    dlColFor: '대상',
    dlColFile: '파일',
    dlColSize: '크기',
    dlChecksums: '체크섬 (SHA256SUMS.txt)',
    dlAllReleases: '모든 릴리스',
    dlFallbackBefore: '최신 버전은',
    dlFallbackLink: '릴리스 페이지',
    dlNotSigned: '아직 코드 서명이 없어서 처음 열 때 시스템 경고가 나옵니다. 자세한 방법은',
    dlDesktopLink: '데스크톱 앱 설치',
  },
} satisfies Record<Locale, Record<string, string>>;

export function t(locale: Locale, key: keyof (typeof strings)['en']): string {
  return strings[locale][key];
}
