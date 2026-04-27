import { Button } from 'antd';
import type { MenuItem } from '../types';
import { StatusPill } from './StatusPill';

type MenuItemRowProps = {
  item: MenuItem;
  onSelect: (item: MenuItem) => void;
};

export function MenuItemRow({ item, onSelect }: MenuItemRowProps) {
  return (
    <article
      className={`group grid grid-cols-[96px_1fr] gap-4 border-b px-1 py-4 transition duration-200 ${
        item.isSoldOut
          ? 'border-stone-200/70 opacity-65'
          : 'border-stone-200/70 hover:border-stone-300/80'
      }`}
    >
      <div className="relative h-[96px] overflow-hidden rounded-[18px] bg-stone-200">
        <img
          className={`h-full w-full object-cover transition duration-500 ${
            item.isSoldOut ? 'grayscale' : 'group-hover:scale-105'
          }`}
          src={item.image}
          alt={item.name}
        />
        {item.isSoldOut ? (
          <div className="absolute inset-0 flex items-center justify-center bg-black/32">
            <StatusPill tone="danger">售罄</StatusPill>
          </div>
        ) : null}
      </div>

      <div className="flex min-w-0 flex-col">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[1rem] font-semibold leading-6 tracking-[-0.03em] text-ink">{item.name}</h3>
          {item.isRecommended ? <StatusPill tone="warm">推荐</StatusPill> : null}
        </div>
        <p className="mt-1.5 line-clamp-2 text-[12px] leading-5 tracking-[-0.01em] text-stone-500">
          {item.description}
        </p>
        <div className="mt-auto flex items-end justify-between pt-3">
          <p className="font-display text-[1.55rem] font-black tracking-[-0.05em] text-clay-700">
            <span className="mr-0.5 text-xs">¥</span>
            {item.price}
          </p>
          <Button
            className={`h-9 border-0 px-0 text-[13px] font-semibold shadow-none ${
              item.isSoldOut
                ? 'bg-transparent text-stone-400'
                : 'bg-transparent text-clay-700 hover:!bg-transparent hover:!text-clay-800'
            }`}
            disabled={item.isSoldOut}
            size="middle"
            type="text"
            onClick={() => onSelect(item)}
          >
            {item.isSoldOut ? '不可点' : '选择 ›'}
          </Button>
        </div>
      </div>
    </article>
  );
}
