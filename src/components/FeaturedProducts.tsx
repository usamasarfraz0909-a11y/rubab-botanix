import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { products } from '../data/products';
import { Reveal } from './MotionPrimitives';
import { ProductCard } from './ProductCard';

export function FeaturedProducts() {
  return (
    <section className="border-b border-black/10 bg-[#F5F2E9]/65 py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal className="mb-14 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-6">
            <p className="text-[11px] font-medium tracking-[0.24em] text-[#5B7A2C] uppercase">
              The Collection
            </p>
            <h2 className="font-editorial text-4xl leading-[1.08] font-medium text-black sm:text-5xl">
              Find a bar that feels right for you.
            </h2>
          </div>

          <div className="space-y-3 lg:col-span-6">
            <p className="text-base leading-relaxed text-black/75">
              Everyone has their own preferences when it comes to everyday cleansing. Some like to
              keep things simple and fragrance-free, while others enjoy a little more in their
              routine.
            </p>
            <p className="font-editorial text-xl italic text-black">
              Here&apos;s where you can start.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        <Reveal delay={0.15} className="mt-14 flex justify-center sm:justify-end">
          <Link
            to="/shop"
            className="group inline-flex items-center gap-3 border border-black bg-transparent px-7 py-3.5 text-xs font-medium tracking-[0.16em] text-black uppercase transition-all duration-300 hover:bg-black hover:text-[#F3FADC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            <span>Explore all soaps</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
