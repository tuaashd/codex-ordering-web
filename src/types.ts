export type RestaurantInfo = {
  name: string;
  isOpen: boolean;
  tableNo: string;
  dineInHint: string;
  heroImage: string;
  notice: string;
};

export type Category = {
  id: string;
  name: string;
};

export type MenuOptionChoice = {
  id: string;
  label: string;
  priceDelta?: number;
  isDefault?: boolean;
};

export type MenuOptionGroup = {
  id: string;
  name: string;
  required?: boolean;
  choices: MenuOptionChoice[];
};

export type MenuItem = {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  image: string;
  isSoldOut: boolean;
  isRecommended: boolean;
  prepTime?: number;
  optionGroups?: MenuOptionGroup[];
};

export type CartSelection = {
  groupId: string;
  groupName: string;
  choiceId: string;
  choiceLabel: string;
  priceDelta: number;
};

export type CartItem = {
  id: string;
  itemId: string;
  name: string;
  image: string;
  basePrice: number;
  quantity: number;
  selections: CartSelection[];
  note: string;
  lineTotal: number;
};

export type OrderStatus = '待接单' | '制作中' | '待取餐或上桌' | '已完成' | '已取消';

export type Order = {
  id: string;
  orderNo: string;
  tableNo: string;
  items: CartItem[];
  totalAmount: number;
  status: OrderStatus;
  note: string;
  createdAt: string;
  estimatedReadyMinutes: number;
};
