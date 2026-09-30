import { buildMetadata } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import { JsonLd } from '@/components/json-ld';
import { DownloadButton } from '@/components/download-button';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { Mascot } from '@/components/logo';

export const metadata = buildMetadata({
  title: '关于我们 - 让看漫画变得更简单',
  description:
    '叭嗒漫画致力于为漫迷提供免费、丰富、流畅的漫画阅读服务，坚持正版内容合作与产品体验打磨，让每一位用户都能轻松追更、快乐看漫画。',
  path: '/about',
  keywords: [
    '关于叭嗒漫画',
    '叭嗒漫画品牌',
    '叭嗒漫画介绍',
    '漫画软件团队',
  ],
});

const VALUES = [
  {
    title: '内容至上',
    desc: '持续引入丰富题材的漫画内容，让不同喜好的读者都能找到归属。',
  },
  {
    title: '体验为本',
    desc: '专注移动端阅读细节，从翻页手势到加载速度都反复打磨。',
  },
  {
    title: '尊重创作',
    desc: '坚持正版合作，保护创作者权益，与内容方共建健康的漫画生态。',
  },
];

export default function AboutPage() {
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
        name: '关于我们',
        item: `${SITE_URL}/about`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <div className="mx-auto max-w-4xl px-4 pt-10 sm:px-6">
        <Breadcrumbs
          items={[
            { name: '首页', href: '/' },
            { name: '关于我们' },
          ]}
        />

        <span className="sticker -rotate-2 bg-brand">关于叭嗒</span>
        <h1 className="mt-5 text-4xl font-bold text-ink sm:text-5xl">
          让<mark>看漫画</mark>变得更简单
        </h1>

        <div className="mt-8 flex items-start gap-6">
          <Mascot className="hidden h-32 w-36 shrink-0 sm:block" />
          <div className="space-y-5 text-base leading-8 text-ink/75">
            <p>
              <strong className="text-ink">叭嗒漫画</strong>
              是一款面向广大漫迷的免费漫画阅读应用。我们相信，好故事值得被更多人轻松看到——无论是通勤路上的片刻空闲，还是睡前的放松时光，打开叭嗒漫画，就能立刻进入精彩的漫画世界。
            </p>
            <p>
              从海量书库、每日更新，到沉浸式阅读器与智能追更提醒，我们围绕「找得到、看得爽、追得上」持续优化产品，让用户把时间留给故事本身。
            </p>
            <p>
              同时，叭嗒漫画坚持正版内容合作，尊重每一位创作者的劳动成果，与合作伙伴共同推动漫画内容生态健康发展。
            </p>
          </div>
        </div>

        <section className="mt-16">
          <h2 className="text-2xl font-bold text-ink">我们坚持的事</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {VALUES.map((value, index) => (
              <div
                key={value.title}
                className="comic-card p-6"
                style={{
                  transform: `rotate(${index === 1 ? 0.8 : -0.6}deg)`,
                }}
              >
                <h3 className="text-lg font-bold text-ink">{value.title}</h3>
                <p className="mt-2 text-sm leading-7 text-ink/65">
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-3xl border-2 border-ink bg-brand p-10 text-center">
          <h2 className="text-3xl font-bold text-ink">和叭嗒一起看漫画</h2>
          <p className="mx-auto mt-3 max-w-lg text-ink/75">
            了解更多不如亲自体验，获取叭嗒漫画下载地址立即开始。
          </p>
          <div className="mt-8 flex justify-center">
            <DownloadButton source="about" />
          </div>
        </section>
      </div>
    </>
  );
}
