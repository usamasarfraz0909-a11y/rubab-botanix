import { Minus, Plus } from 'lucide-react';

interface QuantitySelectorProps {
  quantity: number;
  onChange: (next: number) => void;
  disabled?: boolean;
  min?: number;
  max?: number;
}

export function QuantitySelector({
  quantity,
  onChange,
  disabled = false,
  min = 1,
  max = 20,
}: QuantitySelectorProps) {
  const decrement = () => {
    if (!disabled && quantity > min) {
      onChange(quantity - 1);
    }
  };

  const increment = () => {
    if (!disabled && quantity < max) {
      onChange(quantity + 1);
    }
  };

  return (
    <div className="space-y-2">
      <span className="block text-xs tracking-[0.16em] text-black/65 uppercase">Quantity</span>
      <div className="inline-flex items-center border border-black/20 bg-white/80">
        <button
          type="button"
          onClick={decrement}
          disabled={disabled || quantity <= min}
          aria-label="Decrease quantity"
          className="flex h-11 w-11 items-center justify-center border-r border-black/12 text-black transition-colors hover:bg-[#F3FADC] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-black"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
        <span
          aria-live="polite"
          className="flex h-11 min-w-[3.25rem] items-center justify-center px-3 text-sm font-medium tabular-nums text-black"
        >
          {quantity}
        </span>
        <button
          type="button"
          onClick={increment}
          disabled={disabled || quantity >= max}
          aria-label="Increase quantity"
          className="flex h-11 w-11 items-center justify-center border-l border-black/12 text-black transition-colors hover:bg-[#F3FADC] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-black"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
