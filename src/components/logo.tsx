import { cn } from '@/lib/utils';

/** 气泡小鸡图形（内联 SVG，保证任意尺寸清晰） */
export function Mascot({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 300 240"
      className={className}
      role="img"
      aria-label="叭嗒漫画吉祥物小白鸡"
    >
      <defs>
        <clipPath id="bubbleClip">
          <ellipse cx="150" cy="105" rx="120" ry="88" />
        </clipPath>
      </defs>
      <path
        d="M62 34 q22 -14 42 -10"
        fill="none"
        stroke="#141414"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <path
        d="M238 176 l34 -16"
        fill="none"
        stroke="#141414"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <path
        d="M246 148 q44 6 10 44 q-22 24 -24 -10 q-1 -20 14 -34 z"
        fill="#ffffff"
        stroke="#141414"
        strokeWidth="10"
        strokeLinejoin="round"
      />
      <ellipse
        cx="150"
        cy="105"
        rx="120"
        ry="88"
        fill="#ffffff"
        stroke="#141414"
        strokeWidth="11"
      />
      <g clipPath="url(#bubbleClip)">
        <path d="M40 78 Q150 8 260 78 L260 0 L40 0 z" fill="#A9E11D" />
        <g fill="#ffffff" opacity="0.85">
          {Array.from({ length: 11 }, (_, r) =>
            Array.from({ length: 16 }, (_, c) => {
              const cx = 36 + c * 22 + (r % 2) * 11;
              const cy = 10 + r * 17;
              return <circle key={`${r}-${c}`} cx={cx} cy={cy} r="4.2" />;
            }),
          )}
        </g>
      </g>
      <path
        d="M78 120 q-8 -30 26 -34 q26 -3 18 18 q-6 18 -26 20 q-12 1 -18 -4 z"
        fill="#141414"
      />
      <path
        d="M70 128 q-2 -52 40 -62 q22 -5 40 0 q42 10 40 62 q-1 34 -40 36 h-40 q-39 -2 -40 -36 z"
        fill="#ffffff"
        stroke="#141414"
        strokeWidth="9"
        strokeLinejoin="round"
      />
      <ellipse cx="103" cy="130" rx="15" ry="11" fill="#FFB347" opacity="0.9" />
      <ellipse cx="197" cy="130" rx="15" ry="11" fill="#FFB347" opacity="0.9" />
      <ellipse cx="121" cy="116" rx="7.5" ry="11" fill="#141414" />
      <ellipse cx="179" cy="116" rx="7.5" ry="11" fill="#141414" />
      <path
        d="M137 124 q13 -7 26 0"
        fill="none"
        stroke="#141414"
        strokeWidth="8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** 品牌 Logo：吉祥物 + 叭嗒漫画字标 */
export function Logo({
  className,
  showText = true,
}: {
  className?: string;
  showText?: boolean;
}) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <Mascot className="h-9 w-11 shrink-0" />
      {showText && (
        <span className="font-display text-2xl font-bold tracking-wide text-ink">
          叭嗒漫画
        </span>
      )}
    </span>
  );
}
