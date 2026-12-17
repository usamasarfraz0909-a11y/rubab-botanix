import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { ImageReveal, Reveal } from './MotionPrimitives';

export function PhilosophySection() {
  return (
    <section className="border-b border-black/10 bg-[#FAF9F4] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="space-y-6 lg:col-span-7">
            <div className="space-y-4">
              <p className="text-[11px] font-medium tracking-[0.24em] text-[#5B7A2C] uppercase">
                Timeless Guidance
              </p>
              <h2 className="font-editorial text-4xl leading-[1.08] font-medium text-black sm:text-5xl lg:text-[3.5rem]">
                Why Sunnah-inspired?
              </h2>
              <div className="pt-2">
                <div className="h-px w-20 bg-[#7EA345]" />
              </div>
            </div>

            <div className="space-y-5 text-base leading-[1.8] text-black/80 sm:text-[17px]">
              <p>For us, inspiration doesn&apos;t always have to come from what&apos;s trending.</p>
              <p>
                Sometimes, it&apos;s worth looking back at the teachings we&apos;ve grown up hearing
                about — cleanliness, moderation, simplicity and being mindful of our everyday
                habits.
              </p>
              <p>
                Sunnah inspires the way we think about our products and the little rituals around
                them.
              </p>
              <p>
                We want to bring that inspiration into modern routines, in a way that feels natural
                and meaningful.
              </p>
              <p className="font-editorial text-2xl italic text-black sm:text-3xl">
                Not as a trend. But as a way of thinking.
              </p>
            </div>

            <div className="pt-2">
              <Link
                to="/our-philosophy"
                className="group inline-flex items-center gap-3 border-b border-black pb-1.5 text-xs font-medium tracking-[0.16em] text-black uppercase transition-colors hover:border-[#7EA345] hover:text-[#5B7A2C]"
              >
                <span>Discover our philosophy</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <div className="lg:col-span-5">
            <Reveal delay={0.12}>
              <ImageReveal
                src={siteConfig.assets.sunnahOliveWater}
                alt="Fresh water droplets resting on warm limestone beside an olive branch and folded unbleached linen cloth"
                className="aspect-[4/5] w-full border border-black/12 bg-[#EAE4D3]"
              />
              <p className="mt-3 text-[11px] tracking-[0.16em] text-black/55 uppercase">
                Cleanliness · Moderation · Simplicity
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
