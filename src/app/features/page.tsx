import {
  Bell,
  BookMarked,
  DownloadCloud,
  History,
  Moon,
  Search,
  SlidersHorizontal,
  Smartphone,
} from 'lucide-react';
import { buildMetadata } from '@/lib/seo';
import { BRAND, SITE_URL } from '@/lib/site';
import { JsonLd } from '@/components/json-ld';
import { DownloadButton } from '@/components/download-button';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { SectionHeading } from '@/components/section-heading';
import { Mascot } from '@/components/logo';

export const metadata = buildMetadata({
  title: 'App 功能特色 - 沉浸式阅读器与智能追更',
  description:
    '叭嗒漫画具备海量漫画搜索、智能追更提醒、离线下载、书签续读、阅读历史、护眼夜间模式、上下滑动与左右翻页切换等功能，为漫迷打造沉浸式阅读体验。',
  path: '/features',
  keywords: [
    '叭嗒漫画功能',
    '漫画离线下载',
    '漫画夜间模式',
    '漫画追更提醒',
    '漫画阅读器功能',
  ],
});

const FEATURES = [
  {
    icon: Search,
    title: '海量漫画一键搜索',
    desc: '按作品名、作者、题材关键词快速检索，热门榜单与新书推荐帮助你发现下一部心头好。',
    color: 'bg-brand',
  },
  {
    icon: Bell,
    title: '智能追更提醒',
    desc: '把在追作品加入追更列表，章节更新第一时间推送通知，再也不用反复手动刷新。',
    color: 'bg-pop',
  },
  {
    icon: DownloadCloud,
    title: '离线下载随时看',
    desc: '支持将漫画章节下载到本地，通勤、地铁、弱网环境下也能流畅阅读。',
    color: 'bg-sky',
  },
  {
    icon: BookMarked,
    title: '书签自动续读',
    desc: '阅读进度与书签云端记录，更换设备也能从上次离开的那一格继续看。',
    color: 'bg-blush',
  },
  {
    icon: History,
    title: '阅读历史整理',
    desc: '自动整理浏览记录，最近读过的作品一键找回，翻到哪都心里有数。',
    color: 'bg-brand',
  },
  {
    icon: SlidersHorizontal,
    title: '翻页方式自由切换',
    desc: '上下滑动条漫与左右翻页两种模式随意切换，适配不同作品排版与阅读习惯。',
    color: 'bg-pop',
  },
  {
    icon: Moon,
    title: '夜间护眼模式',
    desc: '深色背景与亮度调节减轻夜间阅读负担，被窝里追漫也不怕刺眼。',
    color: 'bg-sky',
  },
  {
    icon: Smartphone,
    title: '流畅省流体验',
    desc: '针对移动端优化图片加载与缓存策略，翻页顺滑，流量消耗更省心。',
    color: 'bg-blush',
  },
];

export default function FeaturesPage() {
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: '首页',
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: '功能特色',
        item: `${SITE_URL}/features`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <Breadcrumbs
          items={[
            { name: '首页', href: '/' },
            { name: '功能特色' },
          ]}
        />

        <div className="max-w-2xl">
          <span className="sticker -rotate-2 bg-pop text-white">功能清单</span>
          <h1 className="mt-5 text-4xl font-bold text-ink sm:text-5xl">
            为<mark>追漫体验</mark>量身打造
          </h1>
          <p className="mt-5 text-lg leading-8 text-ink/70">
            {BRAND}把找书、追更、阅读、回看每个环节都做了细致打磨，让你只管看，其余的交给我们。
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, index) => (
            <article
              key={feature.title}
              className="comic-card p-6 transition-transform duration-200 hover:-translate-y-1"
              style={{
                transform: `rotate(${index % 3 === 0 ? -0.8 : index % 3 === 1 ? 0.6 : 0}deg)`,
              }}
            >
              <div
                className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border-2 border-ink ${feature.color}`}
              >
                <feature.icon className="h-6 w-6 text-ink" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-ink">{feature.title}</h2>
              <p className="mt-2 text-sm leading-7 text-ink/65">{feature.desc}</p>
            </article>
          ))}
        </div>

        {/* 阅读模式小图解 */}
        <section className="mt-20">
          <SectionHeading
            tag="阅读模式"
            title="两种翻页，怎么顺手怎么来"
            description="条漫与页漫都能获得舒适排版，横竖屏切换也不影响阅读节奏。"
          />
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="comic-card p-8">
              <div className="mx-auto w-32 space-y-3 rounded-2xl border-2 border-ink bg-paper p-4">
                <div className="h-16 rounded-lg border-2 border-ink bg-brand" />
                <div className="h-16 rounded-lg border-2 border-ink bg-blush" />
                <div className="h-16 rounded-lg border-2 border-ink bg-sky" />
                <span className="mx-auto block text-center text-xs font-bold text-ink/50">
                  ↑ 上下滑动 ↑
                </span>
              </div>
              <h3 className="mt-6 text-center text-xl font-bold">
                条漫模式
              </h3>
            </div>
            <div className="comic-card p-8">
              <div className="mx-auto flex w-40 items-center justify-between rounded-2xl border-2 border-ink bg-paper p-4">
                <span className="font-round text-xl font-extrabold text-pop">
                  ‹
                </span>
                <div className="h-32 w-20 rounded-lg border-2 border-ink bg-brand bg-halftone" />
                <span className="font-round text-xl font-extrabold text-pop">
                  ›
                </span>
              </div>
              <h3 className="mt-6 text-center text-xl font-bold">
                页漫翻页
              </h3>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mt-20 rounded-3xl border-2 border-ink bg-brand p-10 text-center">
          <Mascot className="mx-auto h-20 w-24" />
          <h2 className="mt-4 text-3xl font-bold text-ink">
            体验全部功能，就现在
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-ink/75">
            获取叭嗒漫画下载地址，安装后立即使用全部追更与阅读功能。
          </p>
          <div className="mt-8 flex justify-center">
            <DownloadButton source="features" />
          </div>
        </section>
      </div>
    </>
  );
}
