# 项目上下文

### 版本技术栈

- **Framework**: Next.js 16 (App Router)
- **Core**: React 19
- **Language**: TypeScript 5
- **UI 组件**: shadcn/ui (基于 Radix UI)
- **Styling**: Tailwind CSS 4

## 项目简介

「叭嗒漫画」漫画 App 多页面官网着陆页，核心目标是通过 SEO 获取自然流量并引导用户点击**获取下载地址**（全站唯一 CTA，安卓 APK 直链）。设计语言为元气漫画风（粗黑描边、半色调网点、Q 弹硬投影），详见 `DESIGN.md`。

## 目录结构

```
├── public/
│   ├── logo.svg             # 完整品牌 logo（绿底 + 吉祥物 + 叭嗒字标）
│   └── og-default.png       # 1200x630 社交分享图
├── scripts/
│   ├── build.sh / dev.sh / start.sh / prepare.sh
│   └── generate-assets.mjs  # logo/favicon/og 素材生成脚本（sharp）
├── src/
│   ├── app/
│   │   ├── layout.tsx       # 根布局：字体、Header/Footer、默认 SEO、百度统计
│   │   ├── page.tsx         # 首页 /
│   │   ├── features/        # 功能特色 /features
│   │   ├── library/         # 漫画书库 /library
│   │   ├── download/        # 下载安装 /download
│   │   ├── about/           # 关于我们 /about
│   │   ├── robots.ts        # /robots.txt
│   │   ├── sitemap.ts       # /sitemap.xml
│   │   ├── manifest.ts      # /manifest.webmanifest
│   │   ├── icon.svg / apple-icon.png / favicon-*.png
│   ├── components/
│   │   ├── ui/              # shadcn/ui
│   │   ├── layout/          # header / footer / breadcrumbs
│   │   ├── logo.tsx         # Mascot 吉祥物 + Logo（内联 SVG）
│   │   ├── download-button.tsx # 全站唯一 CTA
│   │   ├── json-ld.tsx      # JSON-LD 结构化数据输出
│   │   ├── baidu-tongji.tsx # 百度统计 hm.js
│   │   ├── phone-mockup.tsx # 首页手机展示框
│   │   └── section-heading.tsx
│   └── lib/
│       ├── site.ts          # 站点配置（品牌词、APK 链接、域名、导航）
│       ├── seo.ts           # buildMetadata 统一 SEO 生成器
│       ├── fonts.ts         # next/font 字体配置
│       └── utils.ts         # cn
```

## 包管理规范

**仅允许使用 pnpm**，严禁使用 npm 或 yarn。

- 安装依赖：`pnpm add <package>`（开发依赖加 `-D`）
- 代码检查：`pnpm ts-check`、`pnpm lint`（交付验证统一用 `test_run` 工具）

## SEO 规范（核心）

1. **标题规则**：品牌词固定前置，格式 `叭嗒漫画<页面标题>`，通过 `src/lib/seo.ts` 的 `buildMetadata` 生成，不要手写重复品牌词。
2. 每个页面必须包含：独立 title、description、keywords、canonical（`alternates.canonical`）、OpenGraph、Twitter card。
3. 结构化数据（JSON-LD，schema.org）：
   - 首页：Organization、WebSite、MobileApplication、FAQPage
   - 内页：BreadcrumbList；下载页额外输出 MobileApplication
   - 用 `JsonLd` 组件渲染，FAQ 结构化数据需与页面可见问答内容一致。
4. robots：全站开放，仅屏蔽 `/api/`、`/_next/`，声明 sitemap；sitemap 含全部 5 个页面，首页 priority=1。
5. 百度统计 ID 在 `site.ts` 的 `BAIDU_TONGJI_ID` 维护，通过 `next/script` 延迟加载；下载按钮点击上报 `_trackEvent`。
6. 内容红线：不虚构具体漫画作品名、作者、用户数据；题材描述使用通用分类词。

## 开发规范

### 编码规范

- TypeScript `strict`；禁止隐式 `any` 和 `as any`；所有参数/返回值/解构/事件对象需明确类型，及时清理未使用导入。
- 标点半角；品牌素材通过 `node scripts/generate-assets.mjs` 重新生成。

### 环境变量（禁止硬编码）

- 站点域名：`process.env.COZE_PROJECT_DOMAIN_DEFAULT`（在 `site.ts` 统一读取）
- 服务端口：`process.env.DEPLOY_RUN_PORT`
- 工作目录：`${COZE_WORKSPACE_PATH}`

### next.config 配置规范

- 路径不写死，使用 `path.resolve`、`import.meta.dirname` 或 `process.cwd()` 动态拼接。

### Hydration 问题防范

1. 严禁在 JSX 中直接使用 `typeof window`、`Date.now()`、`Math.random()` 等动态数据；客户端动态逻辑使用 `'use client'` + `useEffect`/`useState`。
2. 禁止使用 `<head>` 标签，统一使用 Metadata API；字体通过 `next/font`（见 `src/lib/fonts.ts`）。

## UI 设计与组件规范

- 默认采用 shadcn/ui（位于 `src/components/ui/`），品牌样式 token 定义在 `globals.css`（ink/paper/brand/blush/pop/sky）。
- CTA 唯一性：全站只允许出现「获取下载地址」这一类转化按钮，不添加应用商店、多平台等竞争入口。
- 漫画卡片用 `.comic-card`（黑描边 + 硬投影），网点纹理用 `.bg-halftone*`，动效用 `cubic-bezier(0.34,1.56,0.64,1)` 并遵守 `prefers-reduced-motion`。
