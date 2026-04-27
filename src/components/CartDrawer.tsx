import { Button, Drawer, Empty } from 'antd';
import type { CartItem } from '../types';
import { calculateCartCount, formatCurrency } from '../lib/ordering';
import { QuantityStepper } from './QuantityStepper';

type CartDrawerProps = {
  cart: CartItem[];
  onClearCart: () => void;
  onClose: () => void;
  onOpenCheckout: () => void;
  onRemoveItem: (cartItemId: string) => void;
  onUpdateQuantity: (cartItemId: string, quantity: number) => void;
  open: boolean;
  totalAmount: number;
};

export function CartDrawer({
  cart,
  onClearCart,
  onClose,
  onOpenCheckout,
  onRemoveItem,
  onUpdateQuantity,
  open,
  totalAmount,
}: CartDrawerProps) {
  const cartCount = calculateCartCount(cart);

  return (
    <Drawer
      classNames={{
        body: 'bg-[linear-gradient(180deg,#fffaf1_0%,#f7f1e8_100%)]',
        footer: 'border-t border-white/70 bg-[linear-gradient(180deg,#fffaf1_0%,#f7f1e8_100%)]',
        header: 'hidden',
        wrapper: 'max-w-[480px] mx-auto',
      }}
      closable={false}
      footer={
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-stone-400">合计</p>
            <p className="mt-1 font-display text-[1.9rem] font-black tracking-[-0.06em] text-clay-700">
              {formatCurrency(totalAmount)}
            </p>
          </div>
          <Button
            className="h-12 min-w-[148px] border-0 bg-ink px-6 text-sm font-semibold text-white hover:!bg-stone-800 hover:!text-white"
            disabled={cart.length === 0}
            shape="round"
            size="large"
            type="primary"
            onClick={onOpenCheckout}
          >
            去结算
          </Button>
        </div>
      }
      height="78svh"
      open={open}
      placement="bottom"
      onClose={onClose}
    >
      <div className="space-y-5">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-stone-400">Cart</p>
            <h2 className="mt-2 font-display text-[2rem] font-black tracking-[-0.06em] text-ink">
              购物车
            </h2>
            <p className="mt-1 text-sm text-stone-500">{cartCount} 件已加入</p>
          </div>
          {cart.length > 0 ? (
            <button
              className="text-sm font-medium text-stone-400 transition hover:text-clay-600"
              type="button"
              onClick={onClearCart}
            >
              清空
            </button>
          ) : null}
        </div>

        {cart.length === 0 ? (
          <div className="flex min-h-[320px] items-center justify-center">
            <Empty description="购物车还是空的" image={Empty.PRESENTED_IMAGE_SIMPLE} />
          </div>
        ) : (
          <div className="space-y-3">
            {cart.map((item) => (
              <article
                key={item.id}
                className="grid grid-cols-[88px_1fr] gap-4 rounded-[26px] border border-white/70 bg-white/78 px-3 py-3 shadow-[0_14px_32px_rgba(39,22,15,0.05)]"
              >
                <div className="h-[88px] overflow-hidden rounded-[18px]">
                  <img className="h-full w-full object-cover" src={item.image} alt={item.name} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-sm font-semibold tracking-[-0.02em] text-ink">{item.name}</h3>
                    <button
                      className="text-xs font-medium text-stone-400 transition hover:text-clay-600"
                      type="button"
                      onClick={() => onRemoveItem(item.id)}
                    >
                      删除
                    </button>
                  </div>
                  <p className="mt-1 text-xs leading-5 text-stone-500">
                    {item.selections.length > 0
                      ? item.selections.map((selection) => `${selection.groupName}:${selection.choiceLabel}`).join(' / ')
                      : '标准配置'}
                  </p>
                  {item.note ? <p className="mt-1 text-xs leading-5 text-clay-600">备注：{item.note}</p> : null}
                  <div className="mt-3 flex items-end justify-between gap-3">
                    <p className="font-display text-[1.45rem] font-black tracking-[-0.05em] text-clay-700">
                      {formatCurrency(item.lineTotal)}
                    </p>
                    <QuantityStepper
                      value={item.quantity}
                      onDecrease={() => onUpdateQuantity(item.id, item.quantity - 1)}
                      onIncrease={() => onUpdateQuantity(item.id, item.quantity + 1)}
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </Drawer>
  );
}
