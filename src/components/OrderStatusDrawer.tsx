import { Button, Drawer, Empty, Steps } from 'antd';
import type { Order } from '../types';
import {
  ORDER_STATUS_FLOW,
  formatCurrency,
  formatOrderTime,
  getNextOrderStatus,
  getStatusStepIndex,
} from '../lib/ordering';

type OrderStatusDrawerProps = {
  onAdvanceStatus: (order: Order) => void;
  onCancelOrder: (orderId: string) => void;
  onClose: () => void;
  open: boolean;
  order: Order | null;
};

export function OrderStatusDrawer({
  onAdvanceStatus,
  onCancelOrder,
  onClose,
  open,
  order,
}: OrderStatusDrawerProps) {
  const canAdvance =
    order && order.status !== '已完成' && order.status !== '已取消' && getNextOrderStatus(order.status) !== order.status;
  const canCancel = order && order.status !== '已完成' && order.status !== '已取消';

  return (
    <Drawer
      classNames={{
        body: 'bg-[linear-gradient(180deg,#fffaf1_0%,#f7f1e8_100%)]',
        footer: 'border-t border-white/70 bg-[linear-gradient(180deg,#fffaf1_0%,#f7f1e8_100%)]',
        header: 'hidden',
        wrapper: 'max-w-[480px] mx-auto',
      }}
      footer={
        order ? (
          <div className="flex items-center justify-between gap-3">
            <Button
              className="h-11 border-stone-300 bg-white px-5 text-sm font-semibold text-stone-600 hover:!border-stone-400 hover:!color-[#27160f]"
              disabled={!canCancel}
              shape="round"
              onClick={() => onCancelOrder(order.id)}
            >
              取消订单
            </Button>
            <Button
              className="h-11 min-w-[152px] border-0 bg-ink px-6 text-sm font-semibold text-white hover:!bg-stone-800 hover:!text-white"
              disabled={!canAdvance}
              shape="round"
              type="primary"
              onClick={() => onAdvanceStatus(order)}
            >
              模拟状态流转
            </Button>
          </div>
        ) : null
      }
      height="82svh"
      open={open}
      placement="bottom"
      onClose={onClose}
    >
      {order ? (
        <div className="space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-stone-400">Order</p>
              <h2 className="mt-2 font-display text-[2rem] font-black tracking-[-0.06em] text-ink">
                订单状态
              </h2>
            </div>
            <div className="text-right">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-stone-400">单号</p>
              <p className="mt-1 text-sm font-semibold text-ink">#{order.orderNo}</p>
            </div>
          </div>

          <section className="rounded-[28px] border border-white/70 bg-white/78 px-4 py-4 shadow-[0_14px_32px_rgba(39,22,15,0.05)]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-stone-400">当前状态</p>
                <h3 className="mt-1 text-lg font-semibold tracking-[-0.02em] text-ink">{order.status}</h3>
              </div>
              <div className="text-right">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-stone-400">桌号</p>
                <p className="mt-1 text-sm font-semibold text-ink">{order.tableNo}</p>
              </div>
            </div>
            <p className="mt-3 text-sm leading-6 text-stone-500">
              下单时间 {formatOrderTime(order.createdAt)} · 预计 {order.estimatedReadyMinutes} 分钟
            </p>
            <div className="mt-5">
              <Steps
                current={getStatusStepIndex(order.status)}
                direction="vertical"
                items={ORDER_STATUS_FLOW.slice(0, 4).map((status) => ({
                  title: status,
                  description:
                    status === '待接单'
                      ? '商家确认订单后开始制作'
                      : status === '制作中'
                        ? '厨房已开始准备你的餐点'
                        : status === '待取餐或上桌'
                          ? '餐点即将送达或可取餐'
                          : '订单流程已经完成',
                }))}
                size="small"
              />
            </div>
          </section>

          <section className="rounded-[28px] border border-white/70 bg-white/78 px-4 py-4 shadow-[0_14px_32px_rgba(39,22,15,0.05)]">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-stone-400">菜品明细</p>
                <h3 className="mt-2 text-base font-semibold tracking-[-0.02em] text-ink">本单内容</h3>
              </div>
              <p className="font-display text-[1.5rem] font-black tracking-[-0.05em] text-clay-700">
                {formatCurrency(order.totalAmount)}
              </p>
            </div>
            <div className="mt-4 space-y-4">
              {order.items.map((item) => (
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
            {order.note ? <p className="mt-4 text-sm leading-6 text-stone-500">订单备注：{order.note}</p> : null}
          </section>
        </div>
      ) : (
        <div className="flex min-h-[360px] items-center justify-center">
          <Empty description="还没有订单" image={Empty.PRESENTED_IMAGE_SIMPLE} />
        </div>
      )}
    </Drawer>
  );
}
