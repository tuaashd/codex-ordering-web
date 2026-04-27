import { Button, Drawer, Empty, Input } from 'antd';
import type { CartItem } from '../types';
import { formatCurrency } from '../lib/ordering';

const { TextArea } = Input;

type CheckoutDrawerProps = {
  cart: CartItem[];
  estimatedReadyMinutes: number;
  onClose: () => void;
  onSubmitOrder: () => void;
  onTableNoChange: (value: string) => void;
  open: boolean;
  orderNote: string;
  setOrderNote: (value: string) => void;
  tableNo: string;
  totalAmount: number;
};

export function CheckoutDrawer({
  cart,
  estimatedReadyMinutes,
  onClose,
  onSubmitOrder,
  onTableNoChange,
  open,
  orderNote,
  setOrderNote,
  tableNo,
  totalAmount,
}: CheckoutDrawerProps) {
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
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-stone-400">待支付金额</p>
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
            onClick={onSubmitOrder}
          >
            提交订单
          </Button>
        </div>
      }
      height="84svh"
      open={open}
      placement="bottom"
      onClose={onClose}
    >
      <div className="space-y-5">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-stone-400">Confirm</p>
          <h2 className="mt-2 font-display text-[2rem] font-black tracking-[-0.06em] text-ink">确认下单</h2>
          <p className="mt-1 text-sm text-stone-500">核对桌号、菜品明细和备注后提交订单</p>
        </div>

        <section className="rounded-[28px] border border-white/70 bg-white/78 px-4 py-4 shadow-[0_14px_32px_rgba(39,22,15,0.05)]">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-stone-400">桌号</p>
          <Input
            className="mt-3"
            placeholder="请输入桌号，例如 A08 桌"
            size="large"
            value={tableNo}
            onChange={(event) => onTableNoChange(event.target.value)}
          />
          <p className="mt-2 text-xs leading-5 text-stone-400">未填写桌号时无法提交订单。</p>
        </section>

        <section className="rounded-[28px] border border-white/70 bg-white/78 px-4 py-4 shadow-[0_14px_32px_rgba(39,22,15,0.05)]">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-stone-400">菜单明细</p>
              <h3 className="mt-2 text-base font-semibold tracking-[-0.02em] text-ink">本次下单</h3>
            </div>
            <p className="text-xs font-medium text-stone-400">预计 {estimatedReadyMinutes} 分钟</p>
          </div>
          {cart.length === 0 ? (
            <div className="flex min-h-[180px] items-center justify-center">
              <Empty description="购物车为空" image={Empty.PRESENTED_IMAGE_SIMPLE} />
            </div>
          ) : (
            <div className="mt-4 space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="border-b border-stone-200/70 pb-4 last:border-b-0 last:pb-0">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold tracking-[-0.02em] text-ink">
                        {item.name} × {item.quantity}
                      </p>
                      <p className="mt-1 text-xs leading-5 text-stone-500">
                        {item.selections.length > 0
                          ? item.selections.map((selection) => `${selection.groupName}:${selection.choiceLabel}`).join(' / ')
                          : '标准配置'}
                      </p>
                      {item.note ? (
                        <p className="mt-1 text-xs leading-5 text-clay-600">备注：{item.note}</p>
                      ) : null}
                    </div>
                    <p className="text-sm font-semibold text-clay-700">{formatCurrency(item.lineTotal)}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-[28px] border border-white/70 bg-white/78 px-4 py-4 shadow-[0_14px_32px_rgba(39,22,15,0.05)]">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-stone-400">订单备注</p>
          <TextArea
            autoSize={{ minRows: 3, maxRows: 4 }}
            className="mt-3"
            maxLength={80}
            placeholder="例如：先上热菜、请尽快上桌"
            value={orderNote}
            onChange={(event) => setOrderNote(event.target.value)}
          />
        </section>
      </div>
    </Drawer>
  );
}
