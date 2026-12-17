import { siteConfig } from '../data/siteConfig';
import { AmbientBackgroundLoop, type AmbientSlide } from './AmbientBackgroundLoop';
import { Reveal } from './MotionPrimitives';

const TAYYIB_BACKDROP_SLIDES: AmbientSlide[] = [
  { src: siteConfig.assets.sunnahOliveWater, position: 'center center' },
  { src: siteConfig.assets.heroBotanicalShadows, position: 'center center' },
];

export function TayyibSection() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#141710] py-24 text-[#FAF9F4] sm:py-32 lg:py-36">
      <AmbientBackgroundLoop
        slides={TAYYIB_BACKDROP_SLIDES}
        intervalMs={6500}
        opacityClassName="opacity-[0.14]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#141710]/65"
      />

      {/* Subtle architectural botanical framing */}
      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto max-w-7xl px-5 sm:px-8 lg:px-12"
      >
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#7EA345]/45 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
        <Reveal className="space-y-10 text-center">
          <p className="text-[11px] font-medium tracking-[0.28em] text-[#7EA345] uppercase">
            Goodness &amp; Wholesomeness
          </p>

          <h2 className="font-editorial text-4xl leading-[1.08] font-normal text-[#F3FADC] sm:text-5xl lg:text-6xl">
            Tayyib. A word that means a lot to us.
          </h2>

          <div className="mx-auto h-px w-16 bg-[#7EA345]/60" />

          <div className="mx-auto max-w-2xl space-y-5 text-base leading-[1.85] text-[#FAF9F4]/85 sm:text-lg">
            <p>Tayyib is more than a word we use to describe our products.</p>
            <p>It represents goodness, purity and wholesomeness.</p>
            <p>
              It&apos;s a reminder to be mindful of what we choose, what we create and the
              intention behind it.
            </p>
            <p>At Rubab Botanix, this is the thought we want to carry into every batch we make.</p>
          </div>

          <p className="pt-4 font-editorial text-2xl italic text-[#F3FADC] sm:text-3xl">
            Goodness in ingredients. Intention in every bar.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
