import type {
  CartItem,
  CartSelection,
  MenuItem,
  MenuOptionChoice,
  Order,
  OrderStatus,
} from '../types';

export const ORDER_STATUS_FLOW: OrderStatus[] = [
  '待接单',
  '制作中',
  '待取餐或上桌',
  '已完成',
  '已取消',
];

export function formatCurrency(amount: number) {
  return `¥${amount.toFixed(0)}`;
}

export function getDefaultSelections(item: MenuItem): Record<string, string> {
  return Object.fromEntries(
    (item.optionGroups ?? []).map((group) => {
      const defaultChoice =
        group.choices.find((choice) => choice.isDefault) ?? group.choices[0];
      return [group.id, defaultChoice?.id ?? ''];
    }),
  );
}

export function findChoice(
  item: MenuItem,
  groupId: string,
  choiceId: string,
): MenuOptionChoice | undefined {
  return item.optionGroups
    ?.find((group) => group.id === groupId)
    ?.choices.find((choice) => choice.id === choiceId);
}

export function buildSelections(
  item: MenuItem,
  selectedOptions: Record<string, string>,
): CartSelection[] {
  return (item.optionGroups ?? []).flatMap((group) => {
    const choiceId = selectedOptions[group.id];
    const choice = group.choices.find((option) => option.id === choiceId);

    if (!choice) {
      return [];
    }

    return [
      {
        groupId: group.id,
        groupName: group.name,
        choiceId: choice.id,
        choiceLabel: choice.label,
        priceDelta: choice.priceDelta ?? 0,
      },
    ];
  });
}

export function calculateUnitPrice(item: MenuItem, selections: CartSelection[]) {
  return item.price + calculateSelectionDelta(selections);
}

export function calculateSelectionDelta(selections: CartSelection[]) {
  return selections.reduce((sum, selection) => sum + selection.priceDelta, 0);
}

export function calculateCartLineTotal(item: MenuItem, selections: CartSelection[], quantity: number) {
  return calculateUnitPrice(item, selections) * quantity;
}

export function calculateCartTotal(cart: CartItem[]) {
  return cart.reduce((sum, item) => sum + item.lineTotal, 0);
}

export function calculateEstimatedReadyMinutes(cart: CartItem[], menu: MenuItem[]) {
  const prepTimes = cart.map((cartItem) => menu.find((item) => item.id === cartItem.itemId)?.prepTime ?? 12);
  return Math.max(...prepTimes, 12) + Math.min(cart.length * 2, 10);
}

export function createCartItem(params: {
  item: MenuItem;
  note: string;
  quantity: number;
  selections: CartSelection[];
}): CartItem {
  const { item, note, quantity, selections } = params;

  return {
    id: `${item.id}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    itemId: item.id,
    name: item.name,
    image: item.image,
    basePrice: item.price,
    quantity,
    selections,
    note,
    lineTotal: calculateCartLineTotal(item, selections, quantity),
  };
}

export function mergeCartItem(cart: CartItem[], nextItem: CartItem) {
  const existingItem = cart.find(
    (item) =>
      item.itemId === nextItem.itemId &&
      item.note === nextItem.note &&
      JSON.stringify(item.selections) === JSON.stringify(nextItem.selections),
  );

  if (!existingItem) {
    return [...cart, nextItem];
  }

  return cart.map((item) =>
    item.id === existingItem.id
      ? {
          ...item,
          quantity: item.quantity + nextItem.quantity,
          lineTotal: (item.quantity + nextItem.quantity) * (item.basePrice + calculateSelectionDelta(item.selections)),
        }
      : item,
  );
}

export function updateCartItemQuantity(cart: CartItem[], cartItemId: string, quantity: number) {
  if (quantity <= 0) {
    return cart.filter((item) => item.id !== cartItemId);
  }

  return cart.map((item) =>
    item.id === cartItemId
      ? {
          ...item,
          quantity,
          lineTotal: quantity * (item.basePrice + calculateSelectionDelta(item.selections)),
        }
      : item,
  );
}

export function calculateCartCount(cart: CartItem[]) {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

export function getNextOrderStatus(currentStatus: OrderStatus) {
  const currentIndex = ORDER_STATUS_FLOW.indexOf(currentStatus);

  if (currentIndex < 0 || currentIndex >= ORDER_STATUS_FLOW.length - 2) {
    return currentStatus;
  }

  return ORDER_STATUS_FLOW[currentIndex + 1];
}

export function getStatusStepIndex(status: OrderStatus) {
  const displayStatuses = ORDER_STATUS_FLOW.slice(0, 4);
  const statusIndex = displayStatuses.indexOf(status);

  if (statusIndex >= 0) {
    return statusIndex;
  }

  return 0;
}

export function createOrder(params: {
  cart: CartItem[];
  tableNo: string;
  note: string;
  estimatedReadyMinutes: number;
}): Order {
  const { cart, tableNo, note, estimatedReadyMinutes } = params;
  const createdAt = new Date().toISOString();
  const stamp = new Date();
  const orderNo = `${stamp.getHours().toString().padStart(2, '0')}${stamp
    .getMinutes()
    .toString()
    .padStart(2, '0')}${Math.floor(Math.random() * 900 + 100)}`;

  return {
    id: `order-${Date.now()}`,
    orderNo,
    tableNo,
    items: cart,
    totalAmount: calculateCartTotal(cart),
    status: '待接单',
    note,
    createdAt,
    estimatedReadyMinutes,
  };
}

export function formatOrderTime(value: string) {
  return new Intl.DateTimeFormat('zh-CN', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value));
}
