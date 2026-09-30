import {
  Baby,
  Crown,
  Drama,
  Ghost,
  Heart,
  Laugh,
  Swords,
  Wand2,
} from 'lucide-react';
import { buildMetadata } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import { JsonLd } from '@/components/json-ld';
import { DownloadButton } from '@/components/download-button';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { SectionHeading } from '@/components/section-heading';
import { Mascot } from '@/components/logo';

export const metadata = buildMetadata({
  title: '书库 - 全题材分类每日更新',
  description:
    '叭嗒漫画书库覆盖热血、恋爱、校园、搞笑、悬疑、玄幻、古风、奇幻等丰富题材，热门榜单与新书专区每日更新，总有一部适合你。',
  path: '/library',
  keywords: [
    '叭嗒漫画书库',
    '漫画题材分类',
    '热血漫画',
    '恋爱漫画',
    '校园漫画',
    '搞笑漫画',
    '悬疑漫画',
    '玄幻漫画',
  ],
});

const CATEGORIES = [
  {
    icon: Swords,
    name: '热血',
    desc: '战斗、冒险、成长，点燃每一次翻页。',
    color: 'bg-pop',
  },
  {
    icon: Heart,
    name: '恋爱',
    desc: '青涩暗恋与甜蜜日常，心动从第一话开始。',
    color: 'bg-blush',
  },
  {
    icon: Baby,
    name: '校园',
    desc: '教室、操场、社团，青春故事轮番上演。',
    color: 'bg-sky',
  },
  {
    icon: Laugh,
    name: '搞笑',
    desc: '脑洞大开的段子与神转折，拯救不开心。',
    color: 'bg-brand',
  },
  {
    icon: Ghost,
    name: '悬疑',
    desc: '层层反转的推理谜题，越看越上头。',
    color: 'bg-ink text-white',
  },
  {
    icon: Wand2,
    name: '玄幻',
    desc: '异世大陆与修仙传奇，想象力没有边界。',
    color: 'bg-pop',
  },
  {
    icon: Crown,
    name: '古风',
    desc: '宫廷权谋与江湖恩怨，一墨一画卷。',
    color: 'bg-blush',
  },
  {
    icon: Drama,
    name: '都市',
    desc: '职场与都市生活故事，真实又有共鸣。',
    color: 'bg-sky',
  },
];

const ZONES = [
  {
    name: '热门榜单',
    desc: '根据阅读热度实时更新，大家都在看的作品一目了然。',
  },
  {
    name: '新书专区',
    desc: '最新上架作品集合，抢先关注潜力新作。',
  },
  {
    name: '每日更新',
    desc: '当日更新章节集中呈现，追更进度不迷路。',
  },
  {
    name: '完结精选',
    desc: '已完结优质作品合集，一口气看完不用等。',
  },
];

export default function LibraryPage() {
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
        name: '漫画书库',
        item: `${SITE_URL}/library`,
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
            { name: '漫画书库' },
          ]}
        />

        <div className="max-w-2xl">
          <span className="sticker -rotate-2 bg-brand">全题材书库</span>
          <h1 className="mt-5 text-4xl font-bold text-ink sm:text-5xl">
            总有一本<mark>合你胃口</mark>
          </h1>
          <p className="mt-5 text-lg leading-8 text-ink/70">
            叭嗒漫画书库题材覆盖全面，榜单与专区每日更新，喜欢的题材直接加入追更列表。
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category, index) => (
            <article
              key={category.name}
              className="comic-card p-6 transition-transform duration-200 hover:-translate-y-1"
              style={{
                transform: `rotate(${index % 2 === 0 ? -0.7 : 0.7}deg)`,
              }}
            >
              <div
                className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border-2 border-ink ${category.color}`}
              >
                <category.icon className="h-6 w-6" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-ink">
                {category.name}
              </h2>
              <p className="mt-2 text-sm leading-7 text-ink/65">
                {category.desc}
              </p>
            </article>
          ))}
        </div>

        <section className="mt-20">
          <SectionHeading
            tag="精选专区"
            title="找书方式不止一种"
            description="榜单、新书、更新、完结四大专区，不同心情都能快速找到想看的漫画。"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {ZONES.map((zone) => (
              <div key={zone.name} className="comic-card flex gap-5 p-7">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-brand font-display text-xl">
                  {zone.name.slice(0, 1)}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-ink">{zone.name}</h3>
                  <p className="mt-1 text-sm leading-7 text-ink/65">
                    {zone.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-20 rounded-3xl border-2 border-ink bg-ink p-10 text-center text-paper">
          <Mascot className="mx-auto h-20 w-24" />
          <h2 className="mt-4 text-3xl font-bold text-paper">
            书库已备好，就等你来看
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-paper/70">
            获取叭嗒漫画下载地址，安装后即可进入全题材书库免费阅读。
          </p>
          <div className="mt-8 flex justify-center">
            <DownloadButton source="library" />
          </div>
        </section>
      </div>
    </>
  );
}
