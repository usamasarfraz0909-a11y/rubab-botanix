import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { EDITORIAL_EASE } from '../utils/motion';
import { AmbientBackgroundLoop, type AmbientSlide } from './AmbientBackgroundLoop';

const HERO_BACKDROP_SLIDES: AmbientSlide[] = [
  { src: siteConfig.assets.heroBotanicalShadows, position: 'center center' },
  { src: siteConfig.assets.heroSoaps, position: 'center center' },
  { src: siteConfig.assets.sunnahOliveWater, position: 'center center' },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-black/10 bg-[#F3FADC]">
      {/* Continuous ambient botanical background loop */}
      <AmbientBackgroundLoop
        slides={HERO_BACKDROP_SLIDES}
        intervalMs={5500}
        opacityClassName="opacity-[0.26]"
        blendClassName="mix-blend-multiply"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F3FADC]/92 via-[#F3FADC]/76 to-[#F3FADC]/30"
      />

      <div className="relative mx-auto max-w-7xl px-5 pt-10 pb-16 sm:px-8 sm:pt-14 sm:pb-24 lg:px-12 lg:pt-16 lg:pb-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: Editorial Headline & Copy */}
          <div className="space-y-8 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
              className="space-y-4"
            >
              <p className="text-xs font-medium tracking-[0.28em] text-[#5B7A2C] uppercase">
                {siteConfig.brandStatement}
              </p>
              <h1 className="font-editorial text-5xl leading-[0.98] font-medium tracking-[-0.01em] text-black sm:text-6xl lg:text-[4.5rem] xl:text-[5rem]">
                {siteConfig.brandName}
              </h1>
              <p className="font-editorial text-2xl italic text-black/85 sm:text-3xl">
                {siteConfig.tagline}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12, ease: EDITORIAL_EASE }}
              className="max-w-xl space-y-4 border-l border-[#7EA345]/60 pl-5 text-base leading-relaxed text-black/85 sm:text-[17px]"
            >
              <p>
                We believe even the simplest things in our everyday routine deserve thought and
                care.
              </p>
              <p>
                At Rubab Botanix, we make handmade cold process soaps using thoughtfully selected
                oils, botanicals and ingredients, bringing together the goodness of nature and the
                inspiration of Sunnah.
              </p>
              <p>
                Because it&apos;s not just about what we make. It&apos;s about why we make it, what
                goes into it and the intention behind every little detail.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22, ease: EDITORIAL_EASE }}
              className="flex flex-col items-stretch gap-3.5 pt-2 sm:flex-row sm:items-center"
            >
              <Link
                to="/shop"
                className="group inline-flex items-center justify-center gap-3 border border-black bg-black px-7 py-4 text-xs font-medium tracking-[0.16em] text-[#F3FADC] uppercase transition-all duration-300 hover:border-[#5B7A2C] hover:bg-[#5B7A2C] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              >
                <span>Shop our soaps</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                to="/our-philosophy"
                className="group inline-flex items-center justify-center gap-3 border border-black/30 bg-[#FAF9F4]/80 px-7 py-4 text-xs font-medium tracking-[0.16em] text-black uppercase transition-all duration-300 hover:border-black hover:bg-[#FAF9F4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              >
                <span>Discover our philosophy</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.34, ease: EDITORIAL_EASE }}
              className="pt-2 text-xs font-medium tracking-[0.22em] text-black/60 uppercase"
            >
              Made with intention. Inspired by Sunnah.
            </motion.p>
          </div>

          {/* Right: Editorial Multi-Soap Botanical Photograph */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.14, ease: EDITORIAL_EASE }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="aspect-[4/5] w-full overflow-hidden border border-black/15 bg-[#EAE4D3] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.22)]">
                <img
                  src={siteConfig.assets.heroSoaps}
                  alt="Handmade cold process goat milk and activated charcoal soaps stacked on rustic wood surrounded by greenery and marigold flowers"
                  loading="eager"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-black/15 pt-2.5 text-[11px] tracking-[0.16em] text-black/70 uppercase">
                <span>Small-Batch Cold Process</span>
                <span>Goat Milk &amp; Charcoal</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
