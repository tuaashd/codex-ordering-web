import type { Category, MenuItem } from '../types';
import { MenuItemRow } from './MenuItemRow';

type MenuListProps = {
  categories: Category[];
  items: MenuItem[];
  activeCategoryId: string;
  hasCart: boolean;
  hasLatestOrder: boolean;
  onOpenLatestOrder: () => void;
  onSelectItem: (item: MenuItem) => void;
};

export function MenuList({
  categories,
  items,
  activeCategoryId,
  hasCart,
  hasLatestOrder,
  onOpenLatestOrder,
  onSelectItem,
}: MenuListProps) {
  return (
    <section className={`min-h-full px-4 pt-3 ${hasCart ? 'pb-28' : 'pb-10'}`}>
      <div
        data-menu-sticky-header
        className="sticky top-0 z-10 -mx-4 mb-3 border-b border-white/60 bg-[linear-gradient(180deg,rgba(255,248,237,0.95)_0%,rgba(250,246,240,0.9)_100%)] px-4 pb-2 pt-1 backdrop-blur-xl"
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-clay-600">Menu</p>
            <h2 className="mt-1 font-display text-[1.6rem] font-black tracking-[-0.07em] text-ink">
              点餐菜单
            </h2>
          </div>
          <p className="rounded-full bg-white/82 px-3 py-1 text-[12px] font-medium text-stone-500 shadow-[0_6px_16px_rgba(39,22,15,0.05)]">
            {items.length} 道
          </p>
        </div>
        <div className="mt-2 flex items-center justify-between gap-3 text-[12px] text-stone-500">
          <div className="flex items-center gap-2">
            <span className="font-medium">浏览</span>
            <span className="rounded-full border border-white/60 bg-white/86 px-3 py-1 text-[12px] font-semibold text-ink shadow-[0_6px_16px_rgba(39,22,15,0.05)]">
              {categories.find((category) => category.id === activeCategoryId)?.name}
            </span>
          </div>
          {hasLatestOrder ? (
            <button
              className="text-[12px] font-semibold text-clay-600 transition hover:text-clay-700"
              type="button"
              onClick={onOpenLatestOrder}
            >
              订单状态
            </button>
          ) : null}
        </div>
      </div>

      <div className="space-y-1">
        {categories.map((category) => {
          const categoryItems = items.filter((item) => item.categoryId === category.id);

          return (
            <section
              key={category.id}
              id={`menu-category-${category.id}`}
              data-category-section={category.id}
              className="scroll-mt-3 pb-7"
            >
              <div data-category-heading className="mb-3 border-b border-stone-200/70 pb-3 pt-1">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-stone-400">
                      Category
                    </p>
                    <h3 className="mt-1 font-display text-[1.55rem] font-black tracking-[-0.06em] text-ink">
                      {category.name}
                    </h3>
                  </div>
                  <p className="shrink-0 text-[12px] font-medium tracking-[-0.01em] text-stone-500">
                    {categoryItems.length} 道菜单
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {categoryItems.map((item) => (
                  <MenuItemRow key={item.id} item={item} onSelect={onSelectItem} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
}
