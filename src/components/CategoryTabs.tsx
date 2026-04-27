import { Anchor } from 'antd';
import type { AnchorProps } from 'antd';

type CategoryTabsProps = {
  activeCategoryId: string;
  getContainer: NonNullable<AnchorProps['getContainer']>;
  items: NonNullable<AnchorProps['items']>;
  onChange: NonNullable<AnchorProps['onChange']>;
  targetOffset: number;
};

export function CategoryTabs({
  activeCategoryId,
  getContainer,
  items,
  onChange,
  targetOffset,
}: CategoryTabsProps) {
  return (
    <aside className="flex w-[96px] shrink-0 flex-col border-r border-stone-200/60 bg-[linear-gradient(180deg,rgba(247,241,232,0.88)_0%,rgba(242,236,228,0.72)_100%)]">
      <div className="px-4 pb-2 pt-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-stone-400">分类</p>
      </div>
      <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 pb-3 pt-2">
        <Anchor
          affix={false}
          bounds={28}
          getContainer={getContainer}
          getCurrentAnchor={() => `#menu-category-${activeCategoryId}`}
          items={items}
          offsetTop={targetOffset}
          onChange={onChange}
          replace
          rootClassName="menu-category-anchor"
          targetOffset={targetOffset}
        />
      </div>
    </aside>
  );
}
