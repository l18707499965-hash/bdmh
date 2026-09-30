import Link from 'next/link';
import { ArrowRight, BookOpen, Bookmark, Bell, Eye, Zap } from 'lucide-react';
import { buildMetadata } from '@/lib/seo';
import { BRAND, LOGO_URL, SITE_URL } from '@/lib/site';
import { JsonLd } from '@/components/json-ld';
import { DownloadButton } from '@/components/download-button';
import { PhoneMockup } from '@/components/phone-mockup';
import { SectionHeading } from '@/components/section-heading';
import { Mascot } from '@/components/logo';

export const metadata = buildMetadata({
  title: '官网 - 海量正版漫画免费看的追漫神器',
  description:
    '叭嗒漫画是一款免费看漫画的手机软件，海量漫画每日更新，支持离线下载、书签续读与更新提醒，覆盖热血、恋爱、校园、搞笑、悬疑、玄幻等热门题材。官网可直接获取叭嗒漫画安卓版下载地址。',
  path: '/',
  keywords: ['漫画阅读器', '免费看漫画', '漫画软件哪个好', '追漫app推荐'],
});

const HIGHLIGHTS = [
  {
    icon: BookOpen,
    title: '海量书库',
    desc: '热血、恋爱、校园、搞笑、悬疑、玄幻等多题材漫画持续上新。',
    color: 'bg-blush',
  },
  {
    icon: Zap,
    title: '每日更新',
    desc: '追更列表实时同步，热门作品第一时间更新不错过。',
    color: 'bg-brand',
  },
  {
    icon: Eye,
    title: '沉浸阅读',
    desc: '上下滑动、左右翻页自由切换，护眼模式陪伴深夜追漫。',
    color: 'bg-sky',
  },
  {
    icon: Bookmark,
    title: '书签续读',
    desc: '自动记录阅读进度，打开 App 就从上次离开的格子继续。',
    color: 'bg-pop',
  },
];

const STEPS = [
  { num: '01', title: '获取下载地址', desc: '点击官网按钮，获取叭嗒漫画安卓安装包直链。' },
  { num: '02', title: '安装应用', desc: '打开安装包按提示完成安装，认准叭嗒品牌。' },
  { num: '03', title: '免费开看', desc: '进入书库挑选心仪漫画，立即开启沉浸式追更。' },
];

export default function HomePage() {
  const organizationLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: BRAND,
    url: SITE_URL,
    logo: LOGO_URL,
    description:
      '叭嗒漫画是一款免费漫画阅读应用，提供海量漫画与沉浸式追更体验。',
  };

  const websiteLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: BRAND,
    url: SITE_URL,
    inLanguage: 'zh-CN',
    publisher: { '@type': 'Organization', name: BRAND, logo: LOGO_URL },
  };

  const softwareAppLd = {
    '@context': 'https://schema.org',
    '@type': 'MobileApplication',
    name: BRAND,
    operatingSystem: 'Android',
    applicationCategory: 'EntertainmentApplication',
    url: SITE_URL,
    downloadUrl:
      'https://bos.liao-hai.chat/manhua/%e5%8f%ad%e5%97%92%e6%bc%ab%e7%94%bb.apk',
    contentRating: 'General',
    inLanguage: 'zh-CN',
    description:
      '叭嗒漫画安卓版，免费漫画阅读器，海量漫画每日更新，支持离线下载、书签续读与更新提醒。',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'CNY',
    },
    publisher: { '@type': 'Organization', name: BRAND },
  };

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: '叭嗒漫画是免费的吗？',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '叭嗒漫画提供大量免费漫画内容，用户可在官网获取下载地址安装后直接阅读。',
        },
      },
      {
        '@type': 'Question',
        name: '叭嗒漫画支持哪些手机？',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '目前叭嗒漫画提供安卓（Android）版本安装包，安卓手机均可下载安装使用。',
        },
      },
      {
        '@type': 'Question',
        name: '在哪里下载叭嗒漫画最安全？',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '请通过叭嗒漫画官网的「获取下载地址」按钮获取安装包，认准官方品牌，避免下载到仿冒应用。',
        },
      },
    ],
  };

  return (
    <>
      <JsonLd data={[organizationLd, websiteLd, softwareAppLd, faqLd]} />

      {/* Hero */}
      <section className="relative overflow-hidden border-b-2 border-ink">
        <div className="absolute inset-0 bg-halftone-light opacity-60" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
          <div className="animate-pop-in">
            <span className="sticker -rotate-2 bg-brand">
              免费漫画 · 每日更新
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-tight text-ink sm:text-5xl md:text-6xl">
              叭嗒漫画
              <br />
              想看的漫画
              <br />
              <mark>这里都有</mark>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-8 text-ink/70">
              海量正版漫画、每日实时更新，配合沉浸式阅读器与追更提醒，让每一次打开
              <strong className="text-ink">叭嗒漫画</strong>
              都像翻开新一期周刊。
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <DownloadButton source="home-hero" />
              <Link
                href="/features"
                className="inline-flex items-center gap-1.5 rounded-2xl px-2 py-2 text-sm font-bold text-ink transition-colors hover:text-pop"
              >
                了解功能特色
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="animate-pop-in" style={{ animationDelay: '120ms' }}>
            <PhoneMockup />
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading
          tag="为什么选叭嗒"
          title="追漫这件事，可以更轻松"
          description="从找书到阅读，叭嗒漫画把漫画 App 该做好的每一步都做扎实。"
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item, index) => (
            <div
              key={item.title}
              className="comic-card group p-6 transition-transform duration-200 hover:-translate-y-1"
              style={{ transform: `rotate(${index % 2 === 0 ? -0.6 : 0.6}deg)` }}
            >
              <div
                className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border-2 border-ink ${item.color}`}
              >
                <item.icon className="h-6 w-6 text-ink" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-ink/65">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA band */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border-2 border-ink bg-brand p-10 text-center md:p-14">
          <div className="absolute inset-0 bg-halftone-brand opacity-30" />
          <div className="relative">
            <Mascot className="mx-auto h-24 w-28" />
            <h2 className="mt-4 text-3xl font-bold text-ink sm:text-4xl">
              现在就开始免费追更
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-ink/75">
              点击按钮获取叭嗒漫画安卓版下载地址，安装后海量漫画随心看。
            </p>
            <div className="mt-8 flex justify-center">
              <DownloadButton source="home-band" />
            </div>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading
          tag="三步上手"
          title="从下载到开看，只要几分钟"
        />
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {STEPS.map((step) => (
            <li key={step.num} className="comic-card p-7">
              <span className="font-round text-4xl font-extrabold text-pop">
                {step.num}
              </span>
              <h3 className="mt-3 text-xl font-bold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-7 text-ink/65">{step.desc}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 text-center">
          <DownloadButton source="home-steps" size="md" />
        </div>
      </section>

      {/* FAQ 文案区（同时被 FAQPage 结构化数据引用） */}
      <section className="mx-auto max-w-3xl px-4 pb-4 sm:px-6">
        <SectionHeading tag="常见问题" title="关于叭嗒漫画" />
        <dl className="mt-10 space-y-5">
          <div className="comic-card p-6">
            <dt className="text-lg font-bold text-ink">叭嗒漫画是免费的吗？</dt>
            <dd className="mt-2 text-sm leading-7 text-ink/65">
              叭嗒漫画提供大量免费漫画内容，获取下载地址安装后即可直接阅读。
            </dd>
          </div>
          <div className="comic-card p-6">
            <dt className="text-lg font-bold text-ink">叭嗒漫画支持哪些手机？</dt>
            <dd className="mt-2 text-sm leading-7 text-ink/65">
              目前提供安卓（Android）版本安装包，安卓手机均可下载安装使用。
            </dd>
          </div>
          <div className="comic-card p-6">
            <dt className="text-lg font-bold text-ink">
              在哪里下载叭嗒漫画最安全？
            </dt>
            <dd className="mt-2 text-sm leading-7 text-ink/65">
              请通过官网「获取下载地址」按钮获取安装包，认准叭嗒漫画品牌，避免下载到仿冒应用。
            </dd>
          </div>
        </dl>
      </section>
    </>
  );
}
