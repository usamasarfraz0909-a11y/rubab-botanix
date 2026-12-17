import { EditorialPageTransition, Reveal } from '../components/MotionPrimitives';
import { PageSEO } from '../components/PageSEO';
import { ProductCard } from '../components/ProductCard';
import { products } from '../data/products';

export function ShopPage() {
  return (
    <EditorialPageTransition>
      <PageSEO
        title="Shop Handmade Cold Process Soaps — Rubab Botanix"
        description="Explore Rubab Botanix handmade cold process soaps in Pakistan: Unscented Goat Milk Soap, Goat Milk & Activated Charcoal Soap, and Scented Goat Milk & Activated Charcoal Soap."
      />

      {/* Editorial Header */}
      <section className="border-b border-black/10 bg-[#F3FADC]/65 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Reveal className="max-w-3xl space-y-5">
            <p className="text-[11px] font-medium tracking-[0.26em] text-[#5B7A2C] uppercase">
              Small-Batch Collection
            </p>
            <h1 className="font-editorial text-4xl leading-[1.06] font-medium text-black sm:text-6xl">
              Thoughtfully made. Naturally inspired.
            </h1>
            <p className="text-base leading-relaxed text-black/80 sm:text-lg">
              Explore our collection of handmade cold process soaps, each made in small batches with
              carefully selected ingredients and intention.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Product Grid */}
      <section className="bg-[#FAF9F4] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>

          <Reveal delay={0.15} className="mt-16 border-t border-black/12 pt-8">
            <div className="grid grid-cols-1 gap-6 text-sm text-black/70 md:grid-cols-3">
              <div>
                <p className="text-xs font-medium tracking-[0.16em] text-black uppercase">
                  Weight Options
                </p>
                <p className="mt-1.5 leading-relaxed">
                  Each soap is available in 90g and 110g variants. Select your preferred weight
                  above or on the product page.
                </p>
              </div>
              <div>
                <p className="text-xs font-medium tracking-[0.16em] text-black uppercase">
                  Direct WhatsApp Ordering
                </p>
                <p className="mt-1.5 leading-relaxed">
                  Orders are placed directly via WhatsApp so we can guide you personally on
                  availability and delivery.
                </p>
              </div>
              <div>
                <p className="text-xs font-medium tracking-[0.16em] text-black uppercase">
                  Cold Process Craft
                </p>
                <p className="mt-1.5 leading-relaxed">
                  Crafted in small batches without unnecessary fillers. Made with intention. Inspired
                  by Sunnah.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </EditorialPageTransition>
  );
}
