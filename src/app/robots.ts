import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

/**
 * 生成 /robots.txt
 * 开放全部内容页，屏蔽接口与 Next 内部路径，并声明站点地图地址
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/_next/'],
      },
      // 百度蜘蛛：全站开放
      {
        userAgent: 'Baiduspider',
        allow: '/',
        disallow: ['/api/', '/_next/'],
      },
      // 必应蜘蛛：全站开放
      {
        userAgent: 'Bingbot',
        allow: '/',
        disallow: ['/api/', '/_next/'],
      },
      // Google 机器人：全站开放
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: ['/api/', '/_next/'],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
