import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export type Crumb = {
  name: string;
  href?: string;
};

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="面包屑" className="mb-8">
      <ol className="flex flex-wrap items-center gap-1 text-sm text-ink/60">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.name} className="flex items-center gap-1">
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="rounded-md px-1.5 py-0.5 transition-colors hover:bg-brand hover:text-ink"
                >
                  {item.name}
                </Link>
              ) : (
                <span
                  className="px-1.5 py-0.5 font-medium text-ink"
                  aria-current={isLast ? 'page' : undefined}
                >
                  {item.name}
                </span>
              )}
              {!isLast && <ChevronRight className="h-3.5 w-3.5" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
