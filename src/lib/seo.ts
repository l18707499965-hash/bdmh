import type { Metadata } from 'next';
import {
  BRAND,
  DEFAULT_KEYWORDS,
  OG_IMAGE_URL,
  SITE_URL,
} from './site';

export type BuildMetadataOptions = {
  /** 页面原有标题（不含品牌词），品牌词会自动前置 */
  title: string;
  description: string;
  /** 规范地址路径，如 /features */
  path: string;
  keywords?: readonly string[];
};

/**
 * 统一生成页面 Metadata：
 * - 品牌词固定在标题最前面，强化品牌词检索匹配
 * - 每页独立 canonical、描述与关键词
 * - 补全 OpenGraph / Twitter，覆盖百度、必应、谷歌常用抓取信号
 */
export function buildMetadata({
  title,
  description,
  path,
  keywords,
}: BuildMetadataOptions): Metadata {
  const fullTitle = `${BRAND}${title}`;
  const url = new URL(path, SITE_URL).toString();
  const mergedKeywords = Array.from(
    new Set([...DEFAULT_KEYWORDS, ...(keywords ?? [])]),
  );

  return {
    title: fullTitle,
    description,
    keywords: mergedKeywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: BRAND,
      locale: 'zh_CN',
      type: 'website',
      images: [
        {
          url: OG_IMAGE_URL,
          width: 1200,
          height: 630,
          alt: `${BRAND}官网 - 海量正版漫画免费看`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [OG_IMAGE_URL],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
  };
}
