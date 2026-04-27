import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { CartItem, Order, OrderStatus } from '../types';
import { restaurantInfo } from '../data/menu';
import { mergeCartItem, updateCartItemQuantity } from '../lib/ordering';

type OrderingStore = {
  cart: CartItem[];
  orders: Order[];
  latestOrderId: string | null;
  tableNo: string;
  addToCart: (item: CartItem) => void;
  clearCart: () => void;
  removeCartItem: (cartItemId: string) => void;
  setTableNo: (tableNo: string) => void;
  submitOrder: (order: Order) => void;
  updateCartItemQuantity: (cartItemId: string, quantity: number) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
};

export const useOrderingStore = create<OrderingStore>()(
  persist(
    (set) => ({
      cart: [],
      orders: [],
      latestOrderId: null,
      tableNo: restaurantInfo.tableNo,
      addToCart: (item) =>
        set((state) => ({
          cart: mergeCartItem(state.cart, item),
        })),
      clearCart: () => set({ cart: [] }),
      removeCartItem: (cartItemId) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.id !== cartItemId),
        })),
      setTableNo: (tableNo) => set({ tableNo }),
      submitOrder: (order) =>
        set((state) => ({
          cart: [],
          latestOrderId: order.id,
          orders: [order, ...state.orders],
        })),
      updateCartItemQuantity: (cartItemId, quantity) =>
        set((state) => ({
          cart: updateCartItemQuantity(state.cart, cartItemId, quantity),
        })),
      updateOrderStatus: (orderId, status) =>
        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === orderId
              ? {
                  ...order,
                  status,
                }
              : order,
          ),
        })),
    }),
    {
      name: 'ordering-web-store',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        cart: state.cart,
        orders: state.orders,
        latestOrderId: state.latestOrderId,
        tableNo: state.tableNo,
      }),
    },
  ),
);
