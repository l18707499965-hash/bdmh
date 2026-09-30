import {
  CheckCircle2,
  FileCheck,
  FolderOpen,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { buildMetadata } from '@/lib/seo';
import { APK_FILE_NAME, APK_URL, SITE_URL } from '@/lib/site';
import { JsonLd } from '@/components/json-ld';
import { DownloadButton } from '@/components/download-button';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { SectionHeading } from '@/components/section-heading';

export const metadata = buildMetadata({
  title: '下载安装 - 安卓版 APK 官方下载',
  description:
    '在叭嗒漫画官网可获取叭嗒漫画安卓版 APK 官方下载地址，附详细安装教程与常见问题，认准叭嗒品牌，安全安装免费看漫画。',
  path: '/download',
  keywords: [
    '叭嗒漫画下载',
    '叭嗒漫画apk',
    '叭嗒漫画安卓版下载',
    '叭嗒漫画安装',
    '叭嗒漫画官方下载',
  ],
});

const INSTALL_STEPS = [
  {
    icon: FolderOpen,
    title: '获取安装包',
    desc: '点击「获取下载地址」，下载叭嗒漫画安卓 APK 文件。',
  },
  {
    icon: FileCheck,
    title: '允许安装',
    desc: '如系统提示，请在设置中允许「安装未知来源应用」，该权限仅用于本次安装。',
  },
  {
    icon: Smartphone,
    title: '完成安装',
    desc: '打开安装包按提示完成安装，桌面出现叭嗒漫画图标即可使用。',
  },
  {
    icon: ShieldCheck,
    title: '开始阅读',
    desc: '启动应用进入书库，选择喜欢的漫画免费开看。',
  },
];

const NOTES = [
  '当前版本适用于安卓（Android）手机和平板设备。',
  '请通过官网按钮获取安装包，文件名应为「叭嗒漫画.apk」，谨防仿冒。',
  '安装时如遇风险提示，确认来源为官方站点后选择继续安装即可。',
  '应用内可在「我的 - 设置」中查看版本信息与更新日志。',
];

export default function DownloadPage() {
  const appLd = {
    '@context': 'https://schema.org',
    '@type': 'MobileApplication',
    name: '叭嗒漫画',
    operatingSystem: 'Android',
    applicationCategory: 'EntertainmentApplication',
    url: `${SITE_URL}/download`,
    downloadUrl: APK_URL,
    contentRating: 'General',
    inLanguage: 'zh-CN',
    description:
      '叭嗒漫画安卓版 APK，免费漫画阅读器，海量漫画每日更新，支持离线下载、书签续读与更新提醒。',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'CNY' },
    publisher: { '@type': 'Organization', name: '叭嗒漫画' },
  };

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
        name: '下载安装',
        item: `${SITE_URL}/download`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={[appLd, breadcrumbLd]} />
      <div className="mx-auto max-w-5xl px-4 pt-10 sm:px-6">
        <Breadcrumbs
          items={[
            { name: '首页', href: '/' },
            { name: '下载安装' },
          ]}
        />

        {/* 下载主卡片 */}
        <section className="relative overflow-hidden rounded-3xl border-2 border-ink bg-brand p-8 sm:p-12">
          <div className="absolute inset-0 bg-halftone-brand opacity-25" />
          <div className="relative grid items-center gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <span className="sticker -rotate-2 bg-white">Android 安卓版</span>
              <h1 className="mt-5 text-4xl font-bold text-ink sm:text-5xl">
                下载<mark>叭嗒漫画</mark>
              </h1>
              <p className="mt-4 max-w-lg text-lg leading-8 text-ink/75">
                海量漫画免费看，每日更新追更不等待。点击按钮即可获取官方安卓版下载地址。
              </p>
              <ul className="mt-6 space-y-2 text-sm text-ink/75">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-ink" />
                  安装包名称：{APK_FILE_NAME}
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-ink" />
                  免费下载 · 官方来源
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-ink" />
                  支持安卓手机与平板
                </li>
              </ul>
            </div>
            <div className="flex justify-center md:justify-end">
              <DownloadButton source="download-hero" />
            </div>
          </div>
        </section>

        {/* 安装步骤 */}
        <section className="mt-20">
          <SectionHeading
            tag="安装教程"
            title="四步完成安装"
            align="left"
          />
          <ol className="mt-10 grid gap-6 sm:grid-cols-2">
            {INSTALL_STEPS.map((step, index) => (
              <li key={step.title} className="comic-card flex gap-5 p-7">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-white">
                  <step.icon className="h-6 w-6 text-ink" />
                </div>
                <div>
                  <span className="font-round text-sm font-bold text-pop">
                    STEP {index + 1}
                  </span>
                  <h2 className="text-xl font-bold text-ink">{step.title}</h2>
                  <p className="mt-1 text-sm leading-7 text-ink/65">
                    {step.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* 注意事项 */}
        <section className="mt-20">
          <SectionHeading tag="下载须知" title="安装前请留意" align="left" />
          <ul className="mt-8 space-y-3">
            {NOTES.map((note) => (
              <li
                key={note}
                className="flex items-start gap-3 rounded-2xl border-2 border-ink bg-white p-4 text-sm leading-7 text-ink/75"
              >
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-pop" />
                {note}
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <DownloadButton source="download-notes" size="md" />
          </div>
        </section>
      </div>
    </>
  );
}
