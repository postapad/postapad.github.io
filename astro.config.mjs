import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import remarkCjkFriendly from 'remark-cjk-friendly';
import starlightLinksValidator from 'starlight-links-validator';

const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join('; ');

const item = (slug, en, ko) => ({ slug, label: en, translations: { ko } });

export default defineConfig({
  site: 'https://postapad.github.io',
  base: '/',
  // Lets **bold** end in punctuation right before a Hangul particle (CommonMark would not close it).
  markdown: { remarkPlugins: [remarkCjkFriendly] },
  integrations: [
    starlight({
      title: 'Postapad',
      logo: { src: './src/assets/logo.svg', alt: '' },
      components: { Header: './src/components/Header.astro', Hero: './src/components/Hero.astro', Footer: './src/components/Footer.astro', ThemeSelect: './src/components/ThemeSelect.astro' },
      favicon: '/favicon.svg',
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        ko: { label: '한국어', lang: 'ko' },
      },
      customCss: ['./src/styles/fonts/pretendard.css', './src/styles/theme.css'],
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/postapad/postapad' }],
      head: [
        { tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP } },
        { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } },
      ],
      plugins: [starlightLinksValidator()],
      sidebar: [
        {
          label: 'Getting started',
          translations: { ko: '시작하기' },
          items: [
            item('manual', 'Welcome', '환영합니다'),
            item('manual/web-app', 'Use it in your browser', '브라우저에서 쓰기'),
            item('manual/desktop', 'Install the desktop app', '데스크톱 앱 설치'),
            item('manual/first-steps', 'First steps', '첫걸음'),
            item('manual/help', 'Help and feedback', '도움말과 의견'),
          ],
        },
        {
          label: 'Writing',
          translations: { ko: '쓰기' },
          items: [
            item('manual/editor', 'Writing and the three views', '쓰기와 세 가지 보기'),
            item('manual/labels', 'Labels and checklists', '라벨과 체크박스'),
            item('manual/dates', 'Due dates and the calendar', '마감일과 달력'),
            item('manual/files', 'Attachments, text files and embeds', '첨부 파일과 텍스트 파일'),
            item('manual/settings', 'Settings and appearance', '설정과 모양'),
          ],
        },
        {
          label: 'Connecting',
          translations: { ko: '연결하기' },
          items: [
            item('manual/links', 'Linking notes', '노트 링크'),
            item('manual/organize', 'Groups, topics and the trash', '그룹, 주제, 휴지통'),
            item('manual/search', 'Search and the command palette', '검색과 명령 팔레트'),
            item('manual/board', 'The sticky board', '스티커 보드'),
            item('manual/dashboard', 'Dashboard and overview views', '대시보드와 모아 보기'),
          ],
        },
        {
          label: 'Your notes',
          translations: { ko: '내 노트' },
          items: [
            item('manual/windows', 'Windows, history and profiles', '창, 기록, 프로필'),
            item('manual/your-notes', 'Where your notes live', '노트가 저장되는 곳'),
            item('manual/git-backup', 'Back up to GitHub', 'GitHub에 백업'),
            item('manual/ai', 'AI (optional)', 'AI (선택)'),
            item('manual/privacy', 'Privacy and network use', '개인정보와 네트워크'),
          ],
        },
        {
          label: 'Sharing and servers',
          translations: { ko: '공유와 서버' },
          items: [
            item('manual/sharing', 'Sharing notes and pairing devices', '노트 공유와 기기 페어링'),
            item('manual/live', 'Editing a note together', '함께 편집하기'),
            item('manual/remote-vaults', 'Opening a vault on a server', '서버의 저장소 열기'),
            item('manual/remote-access', 'Remote access from the desktop app', '데스크톱 앱의 원격 접속'),
            item('manual/self-hosting', 'Run your own server and relay', '서버와 릴레이 직접 운영'),
          ],
        },
        {
          label: 'Plugins and import',
          translations: { ko: '플러그인과 가져오기' },
          items: [
            item('manual/plugins', 'Plugins', '플러그인'),
            item('manual/plugins-index', 'Plugin index', '플러그인 목록'),
            item('manual/import-export', 'Importing and exporting notes', '노트 가져오기와 내보내기'),
          ],
        },
        {
          label: 'Reference',
          translations: { ko: '참고' },
          items: [
            item('manual/shortcuts', 'Keyboard shortcuts', '단축키'),
            item('manual/command-line', 'Command line and MCP', '명령줄과 MCP'),
          ],
        },
      ],
    }),
  ],
});
