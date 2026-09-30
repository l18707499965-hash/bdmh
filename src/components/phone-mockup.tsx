import { Mascot } from '@/components/logo';

/**
 * 手机漫画阅读器展示框（分镜漫画风）
 */
export function PhoneMockup() {
  return (
    <div className="relative mx-auto w-[280px] sm:w-[310px]">
      {/* 手机外框 */}
      <div className="relative rounded-[2.4rem] border-[3px] border-ink bg-ink p-2.5 shadow-[10px_10px_0_0_#141414]">
        <div className="overflow-hidden rounded-[1.9rem] bg-white">
          {/* 顶部栏 */}
          <div className="flex items-center justify-between bg-brand px-5 py-3">
            <span className="font-display text-lg font-bold text-ink">
              叭嗒漫画
            </span>
            <span className="h-2.5 w-2.5 rounded-full border-2 border-ink bg-white" />
          </div>

          {/* 漫画封面网格 */}
          <div className="grid grid-cols-2 gap-3 p-4">
            <div className="space-y-2">
              <div className="flex aspect-[3/4] items-center justify-center rounded-xl border-2 border-ink bg-blush">
                <Mascot className="w-14" />
              </div>
              <div className="h-2 w-3/4 rounded-full bg-ink/80" />
              <div className="h-2 w-1/2 rounded-full bg-ink/30" />
            </div>
            <div className="space-y-2 pt-5">
              <div className="flex aspect-[3/4] items-center justify-center rounded-xl border-2 border-ink bg-sky">
                <span className="font-display text-3xl text-white">热</span>
              </div>
              <div className="h-2 w-3/4 rounded-full bg-ink/80" />
              <div className="h-2 w-1/2 rounded-full bg-ink/30" />
            </div>
            <div className="space-y-2">
              <div className="flex aspect-[3/4] items-center justify-center rounded-xl border-2 border-ink bg-pop">
                <span className="font-display text-3xl text-white">新</span>
              </div>
              <div className="h-2 w-3/4 rounded-full bg-ink/80" />
              <div className="h-2 w-1/2 rounded-full bg-ink/30" />
            </div>
            <div className="space-y-2 pt-5">
              <div className="flex aspect-[3/4] items-center justify-center rounded-xl border-2 border-ink bg-brand bg-halftone">
                <span className="rounded-full bg-white px-2 font-display text-sm text-ink">
                  连更
                </span>
              </div>
              <div className="h-2 w-3/4 rounded-full bg-ink/80" />
              <div className="h-2 w-1/2 rounded-full bg-ink/30" />
            </div>
          </div>

          {/* 底部更新条 */}
          <div className="mx-4 mb-4 flex items-center gap-2 rounded-xl border-2 border-ink bg-white px-3 py-2">
            <span className="sticker -rotate-3 bg-pop px-2 py-0 text-xs text-white">
              更新
            </span>
            <span className="text-xs font-medium text-ink">
              今日上新多部，快去追更
            </span>
          </div>
        </div>
      </div>

      {/* 浮动贴纸 */}
      <div className="absolute -left-10 top-16 hidden rotate-[-12deg] sm:block">
        <div className="sticker bg-white">咻——!</div>
      </div>
      <div className="absolute -right-8 bottom-24 hidden rotate-[10deg] sm:block">
        <div className="sticker bg-pop text-white">免费看!</div>
      </div>
    </div>
  );
}
