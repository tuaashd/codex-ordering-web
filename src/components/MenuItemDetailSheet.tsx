import { Button, Drawer, Input } from 'antd';
import type { MenuItem } from '../types';
import {
  buildSelections,
  calculateCartLineTotal,
  calculateUnitPrice,
  findChoice,
  formatCurrency,
  getDefaultSelections,
} from '../lib/ordering';
import { useEffect, useMemo, useState } from 'react';
import { QuantityStepper } from './QuantityStepper';
import { StatusPill } from './StatusPill';

const { TextArea } = Input;

type MenuItemDetailSheetProps = {
  item: MenuItem | null;
  onAddToCart: (params: {
    item: MenuItem;
    note: string;
    quantity: number;
    selectedOptions: Record<string, string>;
  }) => void;
  onClose: () => void;
  open: boolean;
};

export function MenuItemDetailSheet({
  item,
  onAddToCart,
  onClose,
  open,
}: MenuItemDetailSheetProps) {
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [note, setNote] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!item) {
      return;
    }

    setSelectedOptions(getDefaultSelections(item));
    setNote('');
    setQuantity(1);
  }, [item]);

  const selections = useMemo(
    () => (item ? buildSelections(item, selectedOptions) : []),
    [item, selectedOptions],
  );

  if (!item) {
    return null;
  }

  const unitPrice = calculateUnitPrice(item, selections);
  const totalPrice = calculateCartLineTotal(item, selections, quantity);

  return (
    <Drawer
      classNames={{
        body: 'bg-[linear-gradient(180deg,#fffaf1_0%,#f7f1e8_100%)]',
        footer: 'border-t border-white/70 bg-[linear-gradient(180deg,#fffaf1_0%,#f7f1e8_100%)]',
        header: 'hidden',
        mask: 'backdrop-blur-[2px]',
        wrapper: 'max-w-[480px] mx-auto',
      }}
      closable={false}
      footer={
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-stone-400">合计</p>
            <p className="mt-1 font-display text-[2rem] font-black tracking-[-0.06em] text-clay-700">
              {formatCurrency(totalPrice)}
            </p>
          </div>
          <Button
            className="h-12 min-w-[148px] border-0 bg-ink px-6 text-sm font-semibold text-white hover:!bg-stone-800 hover:!text-white"
            disabled={item.isSoldOut}
            shape="round"
            size="large"
            type="primary"
            onClick={() =>
              onAddToCart({
                item,
                note: note.trim(),
                quantity,
                selectedOptions,
              })
            }
          >
            加入购物车
          </Button>
        </div>
      }
      height="88svh"
      open={open}
      placement="bottom"
      onClose={onClose}
    >
      <div className="space-y-6 pb-4">
        <button
          className="text-[11px] font-bold uppercase tracking-[0.18em] text-stone-400"
          type="button"
          onClick={onClose}
        >
          返回菜单
        </button>

        <div className="overflow-hidden rounded-[34px] bg-ink text-white shadow-[0_24px_70px_rgba(39,22,15,0.18)]">
          <div className="relative h-[280px]">
            <img className="h-full w-full object-cover" src={item.image} alt={item.name} />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.08)_0%,rgba(19,10,7,0.78)_100%)]" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/58">
                    {item.prepTime ?? 12} 分钟制作
                  </p>
                  <h2 className="mt-2 font-display text-[2.15rem] font-black tracking-[-0.07em] text-white">
                    {item.name}
                  </h2>
                  <p className="mt-2 max-w-[280px] text-sm leading-6 text-white/76">{item.description}</p>
                </div>
                {item.isRecommended ? <StatusPill tone="warm">推荐</StatusPill> : null}
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-b border-stone-200/80 pb-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-stone-400">单价</p>
            <p className="mt-1 font-display text-[1.8rem] font-black tracking-[-0.06em] text-clay-700">
              {formatCurrency(unitPrice)}
            </p>
          </div>
          <QuantityStepper
            value={quantity}
            onDecrease={() => setQuantity((current) => Math.max(current - 1, 1))}
            onIncrease={() => setQuantity((current) => current + 1)}
          />
        </div>

        {(item.optionGroups ?? []).map((group) => (
          <section key={group.id} className="space-y-3 border-b border-stone-200/70 pb-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-stone-400">规格</p>
                <h3 className="mt-1 text-base font-semibold tracking-[-0.02em] text-ink">{group.name}</h3>
              </div>
              {group.required ? <span className="text-xs font-medium text-clay-600">必选</span> : null}
            </div>
            <div className="grid grid-cols-2 gap-2">
              {group.choices.map((choice) => {
                const isActive = selectedOptions[group.id] === choice.id;
                const priceDelta = choice.priceDelta ?? 0;

                return (
                  <button
                    key={choice.id}
                    className={`rounded-[20px] border px-4 py-3 text-left transition ${
                      isActive
                        ? 'border-ink bg-ink text-white shadow-[0_12px_28px_rgba(39,22,15,0.16)]'
                        : 'border-white/70 bg-white/82 text-stone-600 shadow-[0_8px_18px_rgba(39,22,15,0.04)] hover:text-ink'
                    }`}
                    type="button"
                    onClick={() =>
                      setSelectedOptions((current) => ({
                        ...current,
                        [group.id]: choice.id,
                      }))
                    }
                  >
                    <span className="block text-sm font-semibold">{choice.label}</span>
                    <span className={`mt-1 block text-xs ${isActive ? 'text-white/68' : 'text-stone-400'}`}>
                      {priceDelta > 0 ? `+${formatCurrency(priceDelta)}` : '标准'}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        ))}

        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-stone-400">备注</p>
              <h3 className="mt-1 text-base font-semibold tracking-[-0.02em] text-ink">口味备注</h3>
            </div>
            <span className="text-xs font-medium text-stone-400">选填</span>
          </div>
          <TextArea
            autoSize={{ minRows: 3, maxRows: 4 }}
            className="rounded-[22px]"
            maxLength={50}
            placeholder="例如：少冰、不要香菜、饭和菜分开装"
            value={note}
            onChange={(event) => setNote(event.target.value)}
          />
        </section>

        <div className="rounded-[26px] border border-white/70 bg-white/78 px-4 py-4 shadow-[0_12px_28px_rgba(39,22,15,0.05)]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-stone-400">已选配置</p>
              <p className="mt-1 text-sm font-medium text-stone-600">
                {selections.length > 0
                  ? selections
                      .map((selection) => {
                        const currentChoice = findChoice(item, selection.groupId, selection.choiceId);
                        return `${selection.groupName} · ${currentChoice?.label ?? selection.choiceLabel}`;
                      })
                      .join(' / ')
                  : '标准配置'}
              </p>
            </div>
            <p className="font-display text-[1.65rem] font-black tracking-[-0.05em] text-clay-700">
              {formatCurrency(totalPrice)}
            </p>
          </div>
        </div>
      </div>
    </Drawer>
  );
}
