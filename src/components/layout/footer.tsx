import Link from 'next/link';
import { BRAND, NAV_ITEMS } from '@/lib/site';
import { Logo } from '@/components/logo';

export function Footer() {
  return (
    <footer className="mt-24 border-t-2 border-ink bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <div className="[&_span:last-child]:text-paper">
            <Logo />
          </div>
          <p className="mt-4 max-w-xs text-sm leading-7 text-paper/70">
            {BRAND}是一款主打沉浸式阅读的免费漫画软件，海量漫画每日更新，追更更轻松。
          </p>
        </div>

        <nav aria-label="底部导航">
          <h2 className="font-display text-lg font-bold text-brand">站内导航</h2>
          <ul className="mt-4 space-y-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  title={item.description}
                  className="text-sm text-paper/80 transition-colors hover:text-brand"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-lg font-bold text-brand">
            温馨提示
          </h2>
          <p className="mt-4 text-sm leading-7 text-paper/70">
            本站内容由版权方提供，仅作宣传展示。请通过官网获取的安装包进行安装，认准{BRAND}品牌，谨防仿冒应用。
          </p>
          <p className="mt-4 text-sm text-paper/50">
            如在使用中遇到问题，可在 App 内「我的 - 帮助与反馈」联系我们。
          </p>
        </div>
      </div>

      <div className="border-t border-paper/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-paper/50 sm:px-6 md:flex-row md:items-center md:justify-between">
          <p>© 2025 {BRAND} 版权所有</p>
          <p>免费漫画 · 每日更新 · 沉浸式追漫体验</p>
        </div>
      </div>
    </footer>
  );
}
