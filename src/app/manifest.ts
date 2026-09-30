import { MetadataRoute } from 'next';
import { BRAND } from '@/lib/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${BRAND} - 海量漫画免费看`,
    short_name: BRAND,
    description:
      '叭嗒漫画是一款免费漫画阅读器，海量漫画每日更新，沉浸式追更体验。',
    start_url: '/',
    display: 'standalone',
    background_color: '#FFFDF5',
    theme_color: '#A9E11D',
    lang: 'zh-CN',
    icons: [
      { src: '/icon.svg', type: 'image/svg+xml', sizes: 'any' },
      { src: '/favicon-48.png', type: 'image/png', sizes: '48x48' },
      { src: '/apple-icon.png', type: 'image/png', sizes: '180x180' },
    ],
  };
}
