import { App as AntApp, ConfigProvider, message } from 'antd';
import { useMemo, useRef, useState } from 'react';
import { CartBar } from './components/CartBar';
import { CartDrawer } from './components/CartDrawer';
import { CategoryTabs } from './components/CategoryTabs';
import { CheckoutDrawer } from './components/CheckoutDrawer';
import { MenuItemDetailSheet } from './components/MenuItemDetailSheet';
import { MenuList } from './components/MenuList';
import { OrderStatusDrawer } from './components/OrderStatusDrawer';
import { StoreHero } from './components/StoreHero';
import { categories, menuItems, restaurantInfo } from './data/menu';
import {
  buildSelections,
  calculateCartCount,
  calculateCartTotal,
  calculateEstimatedReadyMinutes,
  createCartItem,
  createOrder,
  getNextOrderStatus,
} from './lib/ordering';
import { useOrderingStore } from './store/useOrderingStore';
import type { MenuItem, Order } from './types';

const MENU_TARGET_OFFSET = 108;

function App() {
  const [activeCategoryId, setActiveCategoryId] = useState(categories[0].id);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrderStatusOpen, setIsOrderStatusOpen] = useState(false);
  const [orderNote, setOrderNote] = useState('');
  const [messageApi, contextHolder] = message.useMessage();
  const menuScrollRef = useRef<HTMLDivElement>(null);

  const anchorItems = useMemo(
    () =>
      categories.map((category) => ({
        key: category.id,
        href: `#menu-category-${category.id}`,
        title: category.name,
      })),
    [],
  );

  const {
    addToCart,
    cart,
    clearCart,
    latestOrderId,
    orders,
    removeCartItem,
    setTableNo,
    submitOrder,
    tableNo,
    updateCartItemQuantity,
    updateOrderStatus,
  } = useOrderingStore();

  const latestOrder = useMemo(
    () => orders.find((order) => order.id === latestOrderId) ?? orders[0] ?? null,
    [latestOrderId, orders],
  );
  const cartCount = calculateCartCount(cart);
  const cartTotal = calculateCartTotal(cart);
  const estimatedReadyMinutes = calculateEstimatedReadyMinutes(cart, menuItems);

  const handleCategoryChange = (currentLink: string) => {
    const nextCategoryId = currentLink.replace('#menu-category-', '');
    setActiveCategoryId(nextCategoryId);
  };

  const handleSelectItem = (item: MenuItem) => {
    if (item.isSoldOut) {
      messageApi.warning('这道菜已经售罄');
      return;
    }

    setSelectedItem(item);
    setIsDetailOpen(true);
  };

  const handleAddToCart = (params: {
    item: MenuItem;
    note: string;
    quantity: number;
    selectedOptions: Record<string, string>;
  }) => {
    if (!restaurantInfo.isOpen) {
      messageApi.warning('门店当前休息中，暂时不能下单');
      return;
    }

    if (params.item.isSoldOut) {
      messageApi.warning('这道菜已经售罄');
      return;
    }

    const selections = buildSelections(params.item, params.selectedOptions);
    const nextCartItem = createCartItem({
      item: params.item,
      note: params.note,
      quantity: params.quantity,
      selections,
    });

    addToCart(nextCartItem);
    setIsDetailOpen(false);
    setSelectedItem(null);
    messageApi.success('已加入购物车');
  };

  const handleOpenCheckout = () => {
    if (cart.length === 0) {
      messageApi.warning('购物车为空，先选几道菜');
      return;
    }

    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleSubmitOrder = () => {
    if (!restaurantInfo.isOpen) {
      messageApi.warning('门店当前休息中，暂时不能下单');
      return;
    }

    if (!tableNo.trim()) {
      messageApi.warning('请先填写桌号');
      return;
    }

    if (cart.length === 0) {
      messageApi.warning('购物车为空，先选几道菜');
      return;
    }

    const soldOutCartItem = cart.find((cartItem) =>
      menuItems.find((item) => item.id === cartItem.itemId)?.isSoldOut,
    );

    if (soldOutCartItem) {
      messageApi.warning(`“${soldOutCartItem.name}” 已售罄，请先调整购物车`);
      return;
    }

    const nextOrder = createOrder({
      cart,
      tableNo: tableNo.trim(),
      note: orderNote.trim(),
      estimatedReadyMinutes,
    });

    submitOrder(nextOrder);
    setOrderNote('');
    setIsCheckoutOpen(false);
    setIsOrderStatusOpen(true);
    messageApi.success(`订单已提交，单号 #${nextOrder.orderNo}`);
  };

  const handleAdvanceStatus = (order: Order) => {
    const nextStatus = getNextOrderStatus(order.status);
    updateOrderStatus(order.id, nextStatus);
  };

  const handleCancelOrder = (orderId: string) => {
    updateOrderStatus(orderId, '已取消');
  };

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#ea580c',
          colorText: '#27160f',
          colorBgBase: '#fff7ed',
          colorBorder: '#e7e5e4',
          borderRadius: 18,
          fontFamily: '"Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif',
        },
        components: {
          Button: {
            borderRadius: 999,
            defaultShadow: 'none',
            primaryShadow: '0 10px 24px rgba(234,88,12,0.24)',
          },
          Input: {
            borderRadius: 18,
          },
        },
      }}
    >
      <AntApp>
        {contextHolder}
        <main className="h-[100svh] overflow-hidden bg-[radial-gradient(circle_at_top,#ffe7d1_0,#fff6ea_34%,#f8f3ec_100%)] text-ink">
          <div className="relative mx-auto flex h-[100svh] max-w-[480px] flex-col overflow-hidden border-x border-white/50 bg-[linear-gradient(180deg,rgba(255,248,237,0.98)_0%,rgba(250,246,240,0.98)_100%)] shadow-[0_24px_90px_rgba(124,45,18,0.18)]">
            <StoreHero restaurant={{ ...restaurantInfo, tableNo }} />
            <section className="flex min-h-0 flex-1 overflow-hidden">
              <CategoryTabs
                activeCategoryId={activeCategoryId}
                getContainer={() => menuScrollRef.current ?? window}
                items={anchorItems}
                onChange={handleCategoryChange}
                targetOffset={MENU_TARGET_OFFSET}
              />
              <div
                ref={menuScrollRef}
                className="no-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain bg-clay-50"
              >
                <MenuList
                  activeCategoryId={activeCategoryId}
                  categories={categories}
                  hasCart={cartCount > 0}
                  hasLatestOrder={Boolean(latestOrder)}
                  items={menuItems}
                  onOpenLatestOrder={() => setIsOrderStatusOpen(true)}
                  onSelectItem={handleSelectItem}
                />
              </div>
            </section>

            <CartBar cartCount={cartCount} totalAmount={cartTotal} onOpenCart={() => setIsCartOpen(true)} />
          </div>
        </main>

        <MenuItemDetailSheet
          item={selectedItem}
          open={isDetailOpen}
          onAddToCart={handleAddToCart}
          onClose={() => {
            setIsDetailOpen(false);
            setSelectedItem(null);
          }}
        />
        <CartDrawer
          cart={cart}
          open={isCartOpen}
          totalAmount={cartTotal}
          onClearCart={clearCart}
          onClose={() => setIsCartOpen(false)}
          onOpenCheckout={handleOpenCheckout}
          onRemoveItem={removeCartItem}
          onUpdateQuantity={updateCartItemQuantity}
        />
        <CheckoutDrawer
          cart={cart}
          estimatedReadyMinutes={estimatedReadyMinutes}
          open={isCheckoutOpen}
          orderNote={orderNote}
          setOrderNote={setOrderNote}
          tableNo={tableNo}
          totalAmount={cartTotal}
          onClose={() => setIsCheckoutOpen(false)}
          onSubmitOrder={handleSubmitOrder}
          onTableNoChange={setTableNo}
        />
        <OrderStatusDrawer
          open={isOrderStatusOpen}
          order={latestOrder}
          onAdvanceStatus={handleAdvanceStatus}
          onCancelOrder={handleCancelOrder}
          onClose={() => setIsOrderStatusOpen(false)}
        />
      </AntApp>
    </ConfigProvider>
  );
}

export default App;
