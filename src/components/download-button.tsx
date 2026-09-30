'use client';

import { useState } from 'react';
import { Download } from 'lucide-react';
import { APK_URL, BAIDU_TONGJI_ID } from '@/lib/site';
import { cn } from '@/lib/utils';

declare global {
  interface Window {
    _hmt?: Array<unknown>;
  }
}

/**
 * 全站唯一转化按钮：获取下载地址
 * 点击直接访问安卓 APK 直链，并向百度统计上报下载事件
 */
export function DownloadButton({
  size = 'lg',
  className,
  source = 'page',
}: {
  size?: 'lg' | 'md';
  className?: string;
  source?: string;
}) {
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    setClicked(true);
    if (typeof window !== 'undefined' && Array.isArray(window._hmt)) {
      window._hmt.push([
        '_trackEvent',
        'download',
        'click',
        `${source}-${BAIDU_TONGJI_ID.slice(0, 6)}`,
      ]);
    }
  };

  return (
    <a
      href={APK_URL}
      onClick={handleClick}
      aria-label="获取叭嗒漫画安卓版下载地址"
      className={cn(
        'group relative inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-ink bg-brand px-8 font-display font-bold text-ink transition-all duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#141414] active:translate-y-0 active:shadow-[2px_2px_0_0_#141414]',
        size === 'lg' ? 'py-4 text-xl' : 'px-6 py-2.5 text-base',
        clicked && 'bg-blush',
        className,
      )}
    >
      <Download className="h-5 w-5 transition-transform duration-200 group-hover:translate-y-0.5" />
      {clicked ? '正在获取下载地址' : '获取下载地址'}
    </a>
  );
}
