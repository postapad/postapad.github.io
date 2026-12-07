import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';

export default defineConfig({
  site: 'https://postapad.github.io',
  base: '/',
  integrations: [
    starlight({
      title: 'Postapad',
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        ko: { label: '한국어', lang: 'ko' },
      },
      plugins: [starlightLinksValidator()],
      sidebar: [{ label: 'Manual', translations: { ko: '사용 설명서' }, items: [{ autogenerate: { directory: 'manual' } }] }],
    }),
  ],
});
