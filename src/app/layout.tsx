import type { Metadata } from 'next';
import './globals.css';
import { BRAND, OG_IMAGE_URL, SITE_URL } from '@/lib/site';
import { fontDisplay, fontRound, fontSans } from '@/lib/fonts';
import { BaiduTongji } from '@/components/baidu-tongji';
import { RouteChangeTracker } from '@/components/route-change-tracker';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';

export const metadata: Metadata = {
  title: {
    default: `${BRAND}官网 - 海量正版漫画免费看的追漫神器`,
    // 各页面标题自带品牌词，模板直接透传，不重复追加
    template: '%s',
  },
  description:
    '叭嗒漫画是一款免费的看漫画软件，海量漫画每日更新，覆盖热血、恋爱、校园、搞笑、悬疑、玄幻等题材，沉浸式漫画阅读器让追更更轻松。叭嗒漫画安卓版可在官网直接获取下载地址。',
  keywords: [
    '叭嗒漫画',
    '叭嗒',
    '叭嗒漫画下载',
    '叭嗒漫画app',
    '叭嗒漫画官网',
    '叭嗒漫画安卓版',
    '免费漫画',
    '漫画app',
    '看漫画软件',
    '在线漫画',
    '漫画大全',
    '追漫神器',
  ],
  applicationName: BRAND,
  authors: [{ name: BRAND }],
  generator: 'Next.js',
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: ['/icon.svg', '/favicon-16.png', '/favicon-32.png', '/favicon-48.png'],
    apple: '/apple-icon.png',
  },
  manifest: '/manifest.webmanifest',
  openGraph: {
    title: `${BRAND}官网 - 海量正版漫画免费看的追漫神器`,
    description:
      '免费看漫画就上叭嗒漫画，海量漫画每日更新，沉浸式阅读，追更不等待。',
    url: SITE_URL,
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
    title: `${BRAND}官网 - 海量正版漫画免费看的追漫神器`,
    description:
      '免费看漫画就上叭嗒漫画，海量漫画每日更新，沉浸式阅读，追更不等待。',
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
  formatDetection: {
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${fontSans.variable} ${fontDisplay.variable} ${fontRound.variable}`}
    >
      <body className="min-h-screen antialiased">
        <BaiduTongji />
        <RouteChangeTracker />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
