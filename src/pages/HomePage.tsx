import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BrandIntroduction } from '../components/BrandIntroduction';
import { FeaturedProducts } from '../components/FeaturedProducts';
import { FounderSection } from '../components/FounderSection';
import { HeroSection } from '../components/HeroSection';
import { EditorialPageTransition, Reveal } from '../components/MotionPrimitives';
import { PageSEO } from '../components/PageSEO';
import { PhilosophySection } from '../components/PhilosophySection';
import { TayyibSection } from '../components/TayyibSection';

export function HomePage() {
  return (
    <EditorialPageTransition>
      <PageSEO
        title="Rubab Botanix — Sunnah-Inspired Handmade Cold Process Soaps Pakistan"
        description="Rubab Botanix crafts small-batch handmade cold process goat milk and activated charcoal soaps in Pakistan. Made with intention. Inspired by Sunnah."
      />

      <HeroSection />
      <BrandIntroduction />
      <FeaturedProducts />
      <PhilosophySection />
      <TayyibSection />
      <FounderSection />

      {/* Section G — Final CTA */}
      <section className="bg-[#FAF9F4] py-24 sm:py-32">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8 lg:px-12">
          <Reveal className="space-y-7">
            <p className="text-[11px] font-medium tracking-[0.26em] text-[#5B7A2C] uppercase">
              Rubab Botanix
            </p>
            <h2 className="font-editorial text-4xl leading-[1.08] font-medium text-black sm:text-5xl lg:text-6xl">
              Everyday essentials, made with intention.
            </h2>
            <div className="mx-auto max-w-xl space-y-3 text-base leading-relaxed text-black/75 sm:text-lg">
              <p>Thank you for being here and for taking an interest in what we make.</p>
              <p>
                We hope you find something that becomes a thoughtful part of your everyday routine.
              </p>
              <p className="font-editorial text-2xl italic text-black">Explore Rubab Botanix.</p>
            </div>
            <div className="pt-4">
              <Link
                to="/shop"
                className="group inline-flex items-center gap-3 border border-black bg-black px-8 py-4 text-xs font-medium tracking-[0.16em] text-[#F3FADC] uppercase transition-all duration-300 hover:border-[#5B7A2C] hover:bg-[#5B7A2C] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              >
                <span>Shop our collection</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </EditorialPageTransition>
  );
}
