/**
 * 叭嗒漫画官网站点级配置
 * 运行时域名从环境变量读取，不硬编码
 */

export const BRAND = '叭嗒漫画';
export const BRAND_SHORT = '叭嗒';

const rawDomain =
  process.env.COZE_PROJECT_DOMAIN_DEFAULT?.replace(/\/+$/, '') ?? '';
/** 站点根地址，如 https://example.com */
export const SITE_URL = rawDomain || 'https://www.badamanhua.com';

/** 安卓安装包下载地址（唯一下载来源） */
export const APK_URL =
  'https://bos.liao-hai.chat/manhua/%e5%8f%ad%e5%97%92%e6%bc%ab%e7%94%bb.apk';

export const APK_FILE_NAME = '叭嗒漫画.apk';

/** 百度统计站点 ID */
export const BAIDU_TONGJI_ID = '0703701ca9335f3192a0928b0a60c9fb';

export const OG_IMAGE_URL = `${SITE_URL}/og-default.png`;
export const LOGO_URL = `${SITE_URL}/logo.svg`;

/** 默认品牌关键词（每个页面可追加页面词） */
export const DEFAULT_KEYWORDS = [
  '叭嗒漫画',
  '叭嗒',
  '叭嗒漫画下载',
  '叭嗒漫画app',
  '叭嗒漫画官网',
  '漫画',
  '漫画app',
  '免费漫画',
  '看漫画软件',
  '在线漫画',
  '漫画大全',
  '追漫神器',
  '手机漫画',
  '安卓漫画',
] as const;

export type NavItem = {
  title: string;
  href: string;
  description: string;
};

/** 多页面导航 */
export const NAV_ITEMS: NavItem[] = [
  { title: '首页', href: '/', description: '叭嗒漫画官网首页' },
  {
    title: '功能特色',
    href: '/features',
    description: '叭嗒漫画沉浸式阅读与追更功能',
  },
  {
    title: '漫画书库',
    href: '/library',
    description: '叭嗒漫画海量题材分类书库',
  },
  { title: '下载安装', href: '/download', description: '叭嗒漫画安卓版下载' },
  { title: '关于我们', href: '/about', description: '了解叭嗒漫画品牌' },
];
