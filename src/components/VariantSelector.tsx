import type { ProductVariant, WeightOption } from '../data/products';
import { formatPKR } from '../utils/whatsapp';

interface VariantSelectorProps {
  variants: ProductVariant[];
  selectedWeight: WeightOption;
  onSelect: (weight: WeightOption) => void;
  compact?: boolean;
}

export function VariantSelector({
  variants,
  selectedWeight,
  onSelect,
  compact = false,
}: VariantSelectorProps) {
  return (
    <div className="space-y-2.5" role="radiogroup" aria-label="Select soap weight">
      {!compact && (
        <div className="flex items-center justify-between text-xs tracking-[0.16em] text-black/65 uppercase">
          <span>Select Weight</span>
          <span className="font-medium text-black">Selected: {selectedWeight}</span>
        </div>
      )}

      <div className={`grid gap-2.5 ${compact ? 'grid-cols-2' : 'grid-cols-2 sm:max-w-md'}`}>
        {variants.map((variant) => {
          const isSelected = variant.weight === selectedWeight;
          const isConfigured = variant.available && variant.price !== null;

          return (
            <button
              key={variant.weight}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelect(variant.weight)}
              className={`flex flex-col items-start justify-between border text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black ${
                compact ? 'px-3 py-2' : 'px-4 py-3.5'
              } ${
                isSelected
                  ? 'border-black bg-[#F3FADC] text-black shadow-[inset_0_0_0_1px_#000000]'
                  : 'border-black/15 bg-white/70 text-black/80 hover:border-black/45'
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span className={`${compact ? 'text-xs' : 'text-sm'} font-semibold tracking-wide`}>
                  {variant.weight}
                </span>
                {isSelected && (
                  <span className="h-2 w-2 rounded-full bg-[#7EA345]" aria-hidden="true" />
                )}
              </div>
              <span
                className={`mt-0.5 ${compact ? 'text-[11px]' : 'text-xs'} ${
                  isConfigured ? 'text-black/70' : 'italic text-[#5B7A2C]'
                }`}
              >
                {variant.price !== null ? formatPKR(variant.price) : variant.priceNote ?? 'Price coming soon'}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
