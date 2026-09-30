/**
 * 生成叭嗒漫画官网品牌素材：
 * - logo SVG（气泡小鸡 + 叭嗒字标）
 * - favicon SVG / PNG 多尺寸
 * - apple-touch-icon.png
 * - og-default.png（1200x630，社交分享图）
 * 运行：node scripts/generate-assets.mjs
 */
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(__dirname, '../public');
const APP_DIR = path.resolve(__dirname, '../src/app');

const INK = '#141414';
const GREEN = '#A9E11D';
const BLUSH = '#FFB347';

/** 气泡小鸡图形（viewBox 0 0 300 240，不含字标） */
function mascotSvg() {
  return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 240">
  <defs>
    <clipPath id="bubbleClip">
      <ellipse cx="150" cy="105" rx="120" ry="88"/>
    </clipPath>
  </defs>

  <!-- 拟声短线 -->
  <path d="M62 34 q22 -14 42 -10" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>
  <path d="M238 176 l34 -16" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>

  <!-- 气泡尾巴（与气泡主体相连，描边自然衔接） -->
  <path d="M246 148 q44 6 10 44 q-22 24 -24 -10 q-1 -20 14 -34 z" fill="#ffffff" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>

  <!-- 气泡主体 -->
  <ellipse cx="150" cy="105" rx="120" ry="88" fill="#ffffff" stroke="${INK}" stroke-width="11"/>

  <!-- 气泡内顶部网点帽 -->
  <g clip-path="url(#bubbleClip)">
    <path d="M40 78 Q150 8 260 78 L260 0 L40 0 z" fill="${GREEN}"/>
    <g fill="#ffffff" opacity="0.85">
      ${Array.from({ length: 11 }, (_, r) =>
        Array.from({ length: 16 }, (_, c) => {
          const cx = 36 + c * 22 + (r % 2) * 11;
          const cy = 10 + r * 17;
          return `<circle cx="${cx}" cy="${cy}" r="4.2"/>`;
        }).join(''),
      ).join('')}
    </g>
  </g>

  <!-- 小鸡黑色呆毛 -->
  <path d="M78 120 q-8 -30 26 -34 q26 -3 18 18 q-6 18 -26 20 q-12 1 -18 -4 z" fill="${INK}"/>

  <!-- 小鸡身体 -->
  <path d="M70 128
           q-2 -52 40 -62
           q22 -5 40 0
           q42 10 40 62
           q-1 34 -40 36
           h-40
           q-39 -2 -40 -36 z"
        fill="#ffffff" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>

  <!-- 腮红 -->
  <ellipse cx="103" cy="130" rx="15" ry="11" fill="${BLUSH}" opacity="0.9"/>
  <ellipse cx="197" cy="130" rx="15" ry="11" fill="${BLUSH}" opacity="0.9"/>

  <!-- 眼睛 -->
  <ellipse cx="121" cy="116" rx="7.5" ry="11" fill="${INK}"/>
  <ellipse cx="179" cy="116" rx="7.5" ry="11" fill="${INK}"/>

  <!-- 嘴 -->
  <path d="M137 124 q13 -7 26 0" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
</svg>`;
}

/** 完整 logo：绿底 + mascot + 叭嗒字标 */
function logoSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 480" width="560" height="480">
  <rect width="560" height="480" fill="${GREEN}"/>
  <g transform="translate(130 40) scale(1.0)">
    ${mascotSvg()}
  </g>
  <text x="280" y="438" text-anchor="middle"
        font-family="'WenQuanYi Zen Hei','WenQuanYi Micro Hei',sans-serif"
        font-size="108" font-weight="700" letter-spacing="18" fill="${INK}">叭嗒</text>
</svg>`;
}

/** favicon：绿底 + mascot（满版） */
function faviconSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 240">
  <rect width="300" height="240" fill="${GREEN}"/>
  <g transform="translate(0 -2) scale(1)">
    ${mascotSvg()}
  </g>
</svg>`;
}

/** 社交分享 OG 图 1200x630 */
function ogSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${GREEN}"/>

  <!-- 背景网点 -->
  <g fill="#ffffff" opacity="0.35">
    ${Array.from({ length: 10 }, (_, r) =>
      Array.from({ length: 24 }, (_, c) => {
        const cx = 40 + c * 52 + (r % 2) * 26;
        const cy = 30 + r * 68;
        return `<circle cx="${cx}" cy="${cy}" r="7"/>`;
      }).join(''),
    ).join('')}
  </g>

  <!-- 左侧白色漫画卡片 -->
  <g transform="translate(70 70)">
    <rect x="10" y="12" width="420" height="468" rx="28" fill="${INK}" opacity="0.18"/>
    <rect x="0" y="0" width="420" height="468" rx="28" fill="#ffffff" stroke="${INK}" stroke-width="8"/>
    <g transform="translate(70 60) scale(1.05)">
      ${mascotSvg()}
    </g>
    <text x="210" y="430" text-anchor="middle"
          font-family="'WenQuanYi Zen Hei','WenQuanYi Micro Hei',sans-serif"
          font-size="86" font-weight="700" letter-spacing="14" fill="${INK}">叭嗒漫画</text>
  </g>

  <!-- 右侧文案 -->
  <g transform="translate(560 150)">
    <text x="0" y="0" font-family="'WenQuanYi Zen Hei','WenQuanYi Micro Hei',sans-serif"
          font-size="78" font-weight="700" fill="${INK}">追更神器</text>
    <text x="0" y="105" font-family="'WenQuanYi Zen Hei','WenQuanYi Micro Hei',sans-serif"
          font-size="78" font-weight="700" fill="${INK}">想看就看</text>

    <!-- 爆炸星贴纸 -->
    <g transform="translate(330 245)">
      <path d="M0,-95 L26,-30 L95,-30 L39,12 L60,80 L0,40 L-60,80 L-39,12 L-95,-30 L-26,-30 z"
            fill="#FF5C8A" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
      <text x="0" y="22" text-anchor="middle"
            font-family="'WenQuanYi Zen Hei','WenQuanYi Micro Hei',sans-serif"
            font-size="52" font-weight="700" fill="#ffffff">免费看</text>
    </g>

    <text x="0" y="360" font-family="'WenQuanYi Zen Hei','WenQuanYi Micro Hei',sans-serif"
          font-size="34" fill="${INK}" opacity="0.78">海量正版漫画 · 每日更新 · 沉浸式阅读</text>
  </g>
</svg>`;
}

async function main() {
  await fs.mkdir(PUBLIC_DIR, { recursive: true });
  await fs.mkdir(APP_DIR, { recursive: true });

  await fs.writeFile(path.join(PUBLIC_DIR, 'logo.svg'), logoSvg(), 'utf8');
  await fs.writeFile(path.join(APP_DIR, 'icon.svg'), faviconSvg(), 'utf8');

  // favicon PNG 多尺寸
  const favicon = Buffer.from(faviconSvg());
  for (const size of [16, 32, 48]) {
    await sharp(favicon, { density: 384 })
      .resize(size, size, { fit: 'contain', background: GREEN })
      .png()
      .toFile(path.join(APP_DIR, `favicon-${size}.png`));
  }
  // 兼容 favicon.ico 源（Next 优先使用 icon，favicon.ico 保留占位）
  await sharp(favicon, { density: 384 })
    .resize(64, 64, { fit: 'contain', background: GREEN })
    .png()
    .toFile(path.join(PUBLIC_DIR, 'favicon-64.png'));

  // apple-touch-icon 180
  await sharp(favicon, { density: 512 })
    .resize(180, 180, { fit: 'contain', background: GREEN })
    .png()
    .toFile(path.join(APP_DIR, 'apple-icon.png'));

  // OG 图
  await sharp(Buffer.from(ogSvg()), { density: 200 })
    .resize(1200, 630)
    .png()
    .toFile(path.join(PUBLIC_DIR, 'og-default.png'));

  console.log('assets generated');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
