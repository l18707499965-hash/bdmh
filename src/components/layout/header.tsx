'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { NAV_ITEMS } from '@/lib/site';
import { cn } from '@/lib/utils';
import { Logo } from '@/components/logo';

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-paper/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" aria-label="叭嗒漫画官网首页" className="shrink-0">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="主导航">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              title={item.description}
              className={cn(
                'rounded-xl px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:bg-brand',
                isActive(item.href) && 'bg-brand font-bold',
              )}
            >
              {item.title}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-ink md:hidden"
          aria-label={open ? '关闭菜单' : '打开菜单'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav
          className="border-t-2 border-ink bg-paper px-4 py-3 md:hidden"
          aria-label="移动端导航"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={cn(
                'block rounded-xl px-3 py-2.5 text-base font-medium hover:bg-brand',
                isActive(item.href) && 'bg-brand font-bold',
              )}
            >
              {item.title}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
