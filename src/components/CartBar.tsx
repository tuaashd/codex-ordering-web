import { Button } from 'antd';
import { formatCurrency } from '../lib/ordering';

type CartBarProps = {
  cartCount: number;
  totalAmount: number;
  onOpenCart: () => void;
};

export function CartBar({ cartCount, totalAmount, onOpenCart }: CartBarProps) {
  if (cartCount <= 0) {
    return null;
  }

  return (
    <div className="absolute inset-x-3 bottom-3 z-30">
      <button
        className="flex w-full items-center justify-between rounded-[28px] bg-ink px-5 py-4 text-left text-white shadow-[0_20px_50px_rgba(39,22,15,0.28)] transition hover:-translate-y-0.5"
        type="button"
        onClick={onOpenCart}
      >
        <div className="flex items-center gap-4">
          <div className="flex h-11 min-w-11 items-center justify-center rounded-full bg-clay-500 px-3 text-sm font-semibold text-white">
            {cartCount}
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/48">购物车</p>
            <p className="mt-1 text-sm font-medium text-white/74">已选 {cartCount} 件</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <p className="font-display text-[1.8rem] font-black tracking-[-0.06em] text-white">
            {formatCurrency(totalAmount)}
          </p>
          <span className="inline-flex h-11 items-center rounded-full bg-white px-5 text-sm font-semibold text-ink">
            查看
          </span>
        </div>
      </button>
    </div>
  );
}
