import { cn } from '@/lib/utils';

/** 页面分节标题：小标签 + 大标题 + 描述 */
export function SectionHeading({
  tag,
  title,
  description,
  className,
  align = 'center',
}: {
  tag?: string;
  title: React.ReactNode;
  description?: string;
  className?: string;
  align?: 'center' | 'left';
}) {
  return (
    <div
      className={cn(
        align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl',
        className,
      )}
    >
      {tag && (
        <span className="sticker -rotate-2 bg-brand">{tag}</span>
      )}
      <h2 className="mt-4 text-3xl font-bold text-ink sm:text-4xl">{title}</h2>
      {description && (
        <p className="mt-4 text-base leading-8 text-ink/70">{description}</p>
      )}
    </div>
  );
}
