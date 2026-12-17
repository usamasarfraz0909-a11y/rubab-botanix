import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Info } from 'lucide-react';
import {
  getDefaultAvailableVariant,
  products,
  type Product,
  type WeightOption,
} from '../data/products';
import { formatPKR, getDiscountPercentage } from '../utils/whatsapp';
import { IngredientSection } from './IngredientSection';
import { Reveal } from './MotionPrimitives';
import { ProductCard } from './ProductCard';
import { ProductGallery } from './ProductGallery';
import { QuantitySelector } from './QuantitySelector';
import { SoapUsageGuide } from './SoapUsageGuide';
import { VariantSelector } from './VariantSelector';
import { WhatsAppOrderButton } from './WhatsAppOrderButton';

interface ProductDetailsProps {
  product: Product;
}

export function ProductDetails({ product }: ProductDetailsProps) {
  const defaultVariant = getDefaultAvailableVariant(product);
  const [selectedWeight, setSelectedWeight] = useState<WeightOption>(defaultVariant.weight);
  const [quantity, setQuantity] = useState<number>(1);

  const activeVariant =
    product.variants.find((v) => v.weight === selectedWeight) ?? defaultVariant;
  const isVariantOrderable = activeVariant.available && activeVariant.price !== null;
  const totalAmount =
    activeVariant.price !== null ? activeVariant.price * quantity : null;
  const discountPct = getDiscountPercentage(activeVariant.originalPrice, activeVariant.price);
  const relatedProducts = products.filter((p) => p.id !== product.id);

  return (
    <div className="bg-[#FAF9F4]">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-12 lg:py-16">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-black/65 uppercase transition-colors hover:text-black"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Shop</span>
          </Link>
        </nav>

        {/* Main Split Layout */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* LEFT: Gallery */}
          <div className="lg:col-span-6">
            <ProductGallery images={product.images} productName={product.name} />
          </div>

          {/* RIGHT: Purchase & Variant Panel */}
          <div className="flex flex-col justify-start space-y-7 lg:col-span-6">
            <div className="space-y-3 border-b border-black/12 pb-6">
              <p className="text-xs font-medium tracking-[0.22em] text-[#5B7A2C] uppercase">
                {product.subtitle}
              </p>
              <h1 className="font-editorial text-4xl leading-[1.08] font-medium text-black sm:text-5xl">
                {product.name}
              </h1>
              <p className="pt-2 text-base leading-relaxed text-black/75">
                {product.cardDescription}
              </p>
            </div>

            {/* Price Display */}
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-baseline gap-3">
                {activeVariant.originalPrice &&
                  activeVariant.price !== null &&
                  activeVariant.originalPrice > activeVariant.price && (
                    <span className="text-lg text-black/45 line-through">
                      {formatPKR(activeVariant.originalPrice)}
                    </span>
                  )}
                <span className="font-editorial text-4xl font-medium text-black">
                  {activeVariant.price !== null
                    ? formatPKR(activeVariant.price)
                    : activeVariant.priceNote ?? 'Price coming soon'}
                </span>
                {discountPct !== null && (
                  <span className="bg-[#7EA345] px-2.5 py-0.5 text-xs font-medium tracking-[0.14em] text-white uppercase">
                    Save {discountPct}%
                  </span>
                )}
              </div>
              <p className="text-xs text-black/60">
                Selected weight: <strong className="font-medium text-black">{activeVariant.weight}</strong>
                {activeVariant.price === null && ' — Pricing for this weight is awaiting confirmation.'}
              </p>
            </div>

            {/* Weight Selector */}
            <VariantSelector
              variants={product.variants}
              selectedWeight={selectedWeight}
              onSelect={setSelectedWeight}
            />

            {/* Quantity & Live Total */}
            <div className="flex flex-wrap items-end justify-between gap-6 border-y border-black/12 py-5">
              <QuantitySelector
                quantity={quantity}
                onChange={setQuantity}
                disabled={!isVariantOrderable}
              />

              <div className="text-left sm:text-right">
                <span className="block text-xs tracking-[0.16em] text-black/60 uppercase">
                  Total ({quantity} {quantity === 1 ? 'bar' : 'bars'})
                </span>
                <span className="mt-1 block font-editorial text-3xl font-medium text-black tabular-nums">
                  {totalAmount !== null ? formatPKR(totalAmount) : 'Price coming soon'}
                </span>
              </div>
            </div>

            {/* WhatsApp Ordering CTA */}
            <div className="space-y-3">
              <WhatsAppOrderButton
                productName={product.name}
                variant={activeVariant}
                quantity={quantity}
                label="Order on WhatsApp"
                size="lg"
                className="w-full"
              />
              <div className="flex items-start gap-2.5 text-xs leading-relaxed text-black/65">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5B7A2C]" />
                <p>
                  {isVariantOrderable
                    ? 'Clicking Order on WhatsApp opens a pre-filled WhatsApp message with your selected weight and quantity. Send the message directly in WhatsApp to confirm availability and delivery.'
                    : 'This weight option is not yet priced for ordering. Please select an available weight (such as 110g) or contact us on WhatsApp for updates.'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Below the Fold Editorial Details */}
        <div className="mt-20 space-y-16">
          {/* Full Description */}
          <Reveal className="grid grid-cols-1 gap-8 border-t border-black/12 pt-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-[11px] font-medium tracking-[0.22em] text-[#5B7A2C] uppercase">
                About This Bar
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-medium text-black sm:text-4xl">
                Crafted in small batches
              </h2>
            </div>
            <div className="space-y-4 lg:col-span-8">
              {product.description.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={`leading-relaxed ${
                    idx === 0
                      ? 'font-editorial text-2xl italic text-black'
                      : 'text-base text-black/80'
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          <IngredientSection
            keyIngredients={product.keyIngredients}
            fullIngredients={product.fullIngredients}
            whoThisIsFor={product.whoThisIsFor}
          />

          <SoapUsageGuide steps={product.usageSteps} storageNote={product.storageNote} />

          {/* Related Products */}
          <Reveal className="border-t border-black/12 pt-16">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-medium tracking-[0.22em] text-[#5B7A2C] uppercase">
                  Continue Exploring
                </p>
                <h2 className="mt-2 font-editorial text-3xl font-medium text-black sm:text-4xl">
                  More from our collection
                </h2>
              </div>
              <Link
                to="/shop"
                className="editorial-link text-xs font-medium tracking-[0.16em] text-black uppercase"
              >
                View all soaps
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {relatedProducts.map((item, idx) => (
                <ProductCard key={item.id} product={item} index={idx} />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
