import { MessageCircle } from 'lucide-react';
import type { ProductVariant } from '../data/products';
import { buildProductOrderMessage, buildWhatsAppUrl } from '../utils/whatsapp';

interface WhatsAppOrderButtonProps {
  productName: string;
  variant: ProductVariant;
  quantity?: number;
  label?: string;
  size?: 'md' | 'lg';
  className?: string;
}

export function WhatsAppOrderButton({
  productName,
  variant,
  quantity = 1,
  label = 'Order on WhatsApp',
  size = 'lg',
  className = '',
}: WhatsAppOrderButtonProps) {
  const isOrderable = variant.available && variant.price !== null;
  const sizeClasses =
    size === 'md'
      ? 'px-4 py-2.5 text-xs tracking-[0.12em]'
      : 'px-6 py-4 text-xs sm:text-sm tracking-[0.14em]';

  if (!isOrderable || variant.price === null) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        title="Pricing for this weight is awaiting confirmation"
        className={`inline-flex cursor-not-allowed items-center justify-center gap-2 border border-black/15 bg-[#EAE4D3]/60 font-medium text-black/45 uppercase ${sizeClasses} ${className}`}
      >
        <MessageCircle className="h-4 w-4 opacity-50" />
        <span>{variant.priceNote ?? 'Price coming soon'}</span>
      </button>
    );
  }

  const message = buildProductOrderMessage({
    productName,
    weight: variant.weight,
    quantity,
    unitPrice: variant.price,
  });
  const href = buildWhatsAppUrl(message);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center justify-center gap-2.5 border border-black bg-black font-medium text-[#F3FADC] uppercase transition-all duration-300 hover:border-[#5B7A2C] hover:bg-[#5B7A2C] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black ${sizeClasses} ${className}`}
    >
      <MessageCircle className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
      <span>{label}</span>
    </a>
  );
}
