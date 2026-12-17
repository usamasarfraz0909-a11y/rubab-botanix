import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import {
  getDefaultAvailableVariant,
  getLowestConfiguredPrice,
  type Product,
  type WeightOption,
} from '../data/products';
import { formatPKR, getDiscountPercentage } from '../utils/whatsapp';
import { EDITORIAL_EASE } from '../utils/motion';
import { VariantSelector } from './VariantSelector';
import { WhatsAppOrderButton } from './WhatsAppOrderButton';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const defaultVariant = getDefaultAvailableVariant(product);
  const [selectedWeight, setSelectedWeight] = useState<WeightOption>(defaultVariant.weight);

  const activeVariant =
    product.variants.find((v) => v.weight === selectedWeight) ?? defaultVariant;
  const lowestPrice = getLowestConfiguredPrice(product);
  const discountPct = getDiscountPercentage(activeVariant.originalPrice, activeVariant.price);
  const primaryImage = product.images[0];

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: EDITORIAL_EASE }}
      className="group flex flex-col border border-black/12 bg-[#FAF9F4]"
    >
      {/* Image */}
      <Link
        to={`/shop/${product.slug}`}
        className="relative block aspect-[4/5] w-full overflow-hidden border-b border-black/10 bg-[#EAE4D3]"
      >
        <img
          src={primaryImage.src}
          alt={primaryImage.alt}
          loading="lazy"
          style={{ objectPosition: primaryImage.objectPosition ?? 'center center' }}
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />
        {discountPct !== null && (
          <span className="absolute top-3 left-3 bg-[#7EA345] px-2.5 py-1 text-[11px] font-medium tracking-[0.14em] text-white uppercase">
            {discountPct}% Off
          </span>
        )}
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div className="space-y-3">
          <div>
            <p className="text-[11px] tracking-[0.18em] text-[#5B7A2C] uppercase">
              {product.subtitle}
            </p>
            <h3 className="mt-1.5 font-editorial text-2xl leading-snug font-medium text-black">
              <Link
                to={`/shop/${product.slug}`}
                className="transition-colors hover:text-[#5B7A2C]"
              >
                {product.name}
              </Link>
            </h3>
          </div>

          <p className="text-sm leading-relaxed text-black/75">{product.cardDescription}</p>
        </div>

        <div className="mt-6 space-y-5">
          {/* Price Summary */}
          <div className="border-t border-black/10 pt-4">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-xs tracking-[0.14em] text-black/55 uppercase">
                {activeVariant.weight} Price
              </span>
              <div className="flex items-baseline gap-2">
                {activeVariant.originalPrice &&
                  activeVariant.price !== null &&
                  activeVariant.originalPrice > activeVariant.price && (
                    <span className="text-xs text-black/45 line-through">
                      {formatPKR(activeVariant.originalPrice)}
                    </span>
                  )}
                <span className="font-editorial text-2xl font-medium text-black">
                  {activeVariant.price !== null
                    ? formatPKR(activeVariant.price)
                    : activeVariant.priceNote ?? 'Price coming soon'}
                </span>
              </div>
            </div>
            {lowestPrice !== null && (
              <p className="mt-1 text-[11px] text-black/55">
                Starting from {formatPKR(lowestPrice)} · Available in{' '}
                {product.variants.map((v) => v.weight).join(' & ')}
              </p>
            )}
          </div>

          {/* Selectable Weight Variants */}
          <VariantSelector
            variants={product.variants}
            selectedWeight={selectedWeight}
            onSelect={setSelectedWeight}
            compact
          />

          {/* Actions */}
          <div className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2">
            <Link
              to={`/shop/${product.slug}`}
              className="inline-flex items-center justify-center gap-2 border border-black/25 bg-transparent px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-black uppercase transition-colors hover:border-black hover:bg-[#F3FADC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              <span>View Details</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>

            <WhatsAppOrderButton
              productName={product.name}
              variant={activeVariant}
              quantity={1}
              label="Buy Now"
              size="md"
            />
          </div>
        </div>
      </div>
    </motion.article>
  );
}
