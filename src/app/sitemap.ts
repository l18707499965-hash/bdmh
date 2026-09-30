import type { MetadataRoute } from 'next';
import { NAV_ITEMS, SITE_URL } from '@/lib/site';

/**
 * 生成 /sitemap.xml
 * 包含官网全部公开页面，首页优先级最高
 */
export default function sitemap(): MetadataRoute.Sitemap {
  // 固定内容更新时间基准，避免构建期动态时间影响抓取稳定性
  const baseDate = new Date('2025-09-01T00:00:00.000Z');

  return NAV_ITEMS.map((item) => {
    const isHome = item.href === '/';
    return {
      url: new URL(item.href, SITE_URL).toString(),
      lastModified: baseDate,
      changeFrequency: isHome ? 'daily' : 'weekly',
      priority: isHome ? 1 : 0.8,
    };
  });
}
