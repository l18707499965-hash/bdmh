'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

/**
 * SPA 路由变化 PV 上报
 * 百度统计默认只统计整页加载，Next.js 客户端路由切换时
 * 需要手动推送 _trackPageview，否则站内跳转不产生 PV。
 * 首屏 PV 由 hm.js 自身统计，这里跳过首次挂载避免重复计数。
 */
export function RouteChangeTracker() {
  const pathname = usePathname();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (typeof window !== 'undefined' && Array.isArray(window._hmt)) {
      window._hmt.push(['_trackPageview', pathname]);
    }
  }, [pathname]);

  return null;
}
