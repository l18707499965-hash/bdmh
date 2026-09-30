import { Baloo_2, Noto_Sans_SC, ZCOOL_KuaiLe } from 'next/font/google';

/** 漫画标题字体（站酷快乐体） */
export const fontDisplay = ZCOOL_KuaiLe({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

/** 正文字体（思源黑体） */
export const fontSans = Noto_Sans_SC({
  weight: ['400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

/** 圆润数字/英文点缀字体 */
export const fontRound = Baloo_2({
  weight: ['500', '700', '800'],
  subsets: ['latin'],
  variable: '--font-round',
  display: 'swap',
});
