import type { RestaurantInfo } from '../types';
import { StatusPill } from './StatusPill';

type StoreHeroProps = {
  restaurant: RestaurantInfo;
};

export function StoreHero({ restaurant }: StoreHeroProps) {
  return (
    <section className="relative h-[28svh] min-h-[212px] max-h-[284px] shrink-0 overflow-hidden bg-ink text-white">
      <img
        className="absolute inset-0 h-full w-full object-cover"
        src={restaurant.heroImage}
        alt={`${restaurant.name} 招牌菜主视觉`}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_76%_18%,rgba(255,189,120,0.24),transparent_26%),linear-gradient(180deg,rgba(24,13,9,0.18)_0%,rgba(24,13,9,0.4)_44%,rgba(24,13,9,0.84)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-16 bg-[linear-gradient(180deg,transparent,rgba(16,10,7,0.38))]" />
      <div className="relative flex h-full flex-col justify-between px-5 pb-4 pt-4">
        <header className="flex items-center justify-between animate-soft-fade">
          <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/58">
            堂食点单
          </div>
          <StatusPill tone={restaurant.isOpen ? 'open' : 'danger'}>
            {restaurant.isOpen ? '营业中' : '休息中'}
          </StatusPill>
        </header>

        <div className="max-w-[320px] animate-rise-in">
          <p className="mb-2 text-[11px] font-semibold tracking-[0.16em] text-white/62">
            {restaurant.tableNo}
          </p>
          <h1 className="font-display text-[2.45rem] font-black leading-[0.98] tracking-[-0.08em] text-white drop-shadow sm:text-[2.9rem]">
            {restaurant.name}
          </h1>
          <p className="mt-2 max-w-[288px] text-[13px] leading-6 text-white/80 sm:text-sm">
            {restaurant.dineInHint}
          </p>
        </div>

        <div className="animate-rise-in flex items-center justify-between gap-3 border-t border-white/10 pt-3 [animation-delay:140ms]">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/48">店铺提示</p>
            <p className="mt-1 text-[12px] leading-5 text-white/76">{restaurant.notice}</p>
          </div>
          <div className="shrink-0 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white/78 backdrop-blur">
            堂食
          </div>
        </div>
      </div>
    </section>
  );
}
