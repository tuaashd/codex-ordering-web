type QuantityStepperProps = {
  onDecrease: () => void;
  onIncrease: () => void;
  value: number;
};

export function QuantityStepper({ onDecrease, onIncrease, value }: QuantityStepperProps) {
  return (
    <div className="inline-flex items-center rounded-full border border-stone-200 bg-white/92 p-1 shadow-[0_8px_20px_rgba(39,22,15,0.06)]">
      <button
        className="flex h-8 w-8 items-center justify-center rounded-full text-lg font-semibold text-stone-500 transition hover:bg-stone-100 hover:text-ink"
        type="button"
        onClick={onDecrease}
      >
        -
      </button>
      <span className="min-w-8 px-3 text-center text-sm font-semibold text-ink">{value}</span>
      <button
        className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-lg font-semibold text-white transition hover:bg-stone-800"
        type="button"
        onClick={onIncrease}
      >
        +
      </button>
    </div>
  );
}
