import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  EditorialPageTransition,
  ImageReveal,
  ParallaxFrame,
  Reveal,
} from '../components/MotionPrimitives';
import { PageSEO } from '../components/PageSEO';
import { siteConfig } from '../data/siteConfig';

export function PhilosophyPage() {
  return (
    <EditorialPageTransition>
      <PageSEO
        title="Our Philosophy — Rubab Botanix"
        description="More than a bar of soap. Discover Rubab Botanix: made with intention, inspired by Sunnah, understanding Tayyib, cold process soapmaking, and founder Ume Rubab."
      />

      {/* Editorial Hero */}
      <section className="border-b border-black/10 bg-[#F3FADC]/70 py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <Reveal className="space-y-4 lg:col-span-8">
              <p className="text-[11px] font-medium tracking-[0.26em] text-[#5B7A2C] uppercase">
                Our Philosophy
              </p>
              <h1 className="font-editorial text-5xl leading-[1.04] font-medium text-black sm:text-6xl lg:text-7xl">
                More than a bar of soap.
              </h1>
            </Reveal>
            <Reveal delay={0.12} className="lg:col-span-4">
              <p className="border-l border-[#7EA345] pl-4 text-sm leading-relaxed text-black/75">
                Made with intention. Inspired by Sunnah. Bringing simplicity, goodness and
                thoughtfulness into everyday cleansing.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 1. Made with intention */}
      <section className="border-b border-black/10 bg-[#FAF9F4] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="space-y-6 lg:col-span-7">
              <p className="text-[11px] font-medium tracking-[0.24em] text-[#5B7A2C] uppercase">
                01 · Purpose
              </p>
              <h2 className="font-editorial text-4xl leading-[1.1] font-medium text-black sm:text-5xl">
                Made with intention.
              </h2>
              <div className="space-y-4 text-base leading-[1.85] text-black/80 sm:text-[17px]">
                <p>
                  We believe even the simplest things in our everyday routine deserve thought and
                  care.
                </p>
                <p>
                  At Rubab Botanix, we make handmade cold process soaps using thoughtfully selected
                  oils, botanicals and ingredients, bringing together the goodness of nature and
                  the inspiration of Sunnah.
                </p>
                <p className="font-editorial text-2xl italic text-black">
                  Because it&apos;s not just about what we make. It&apos;s about why we make it,
                  what goes into it and the intention behind every little detail.
                </p>
              </div>
            </Reveal>

            <div className="lg:col-span-5">
              <Reveal delay={0.1}>
                <ParallaxFrame
                  src={siteConfig.assets.heroSoaps}
                  alt="Handmade cold process goat milk and charcoal soap bars arranged outdoors with botanicals"
                  className="aspect-[4/5] w-full border border-black/12 bg-[#EAE4D3]"
                  offset={20}
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Inspired by Sunnah */}
      <section className="border-b border-black/10 bg-[#F5F2E9]/70 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="order-2 lg:order-1 lg:col-span-5">
              <Reveal>
                <ImageReveal
                  src={siteConfig.assets.sunnahOliveWater}
                  alt="Fresh water droplets resting on limestone beside an olive branch and organic linen cloth"
                  className="aspect-[4/5] w-full border border-black/12 bg-[#EAE4D3]"
                />
              </Reveal>
            </div>

            <Reveal delay={0.1} className="order-1 space-y-6 lg:order-2 lg:col-span-7">
              <div className="space-y-4">
                <p className="text-[11px] font-medium tracking-[0.24em] text-[#5B7A2C] uppercase">
                  02 · Heritage &amp; Habits
                </p>
                <h2 className="font-editorial text-4xl leading-[1.1] font-medium text-black sm:text-5xl">
                  Inspired by Sunnah.
                </h2>
              </div>

              <div className="space-y-5 text-base leading-[1.85] text-black/80 sm:text-[17px]">
                <p>For us, inspiration doesn&apos;t always have to come from what&apos;s trending.</p>
                <p>
                  Sometimes, it&apos;s worth looking back at the teachings we&apos;ve grown up
                  hearing about — cleanliness, moderation, simplicity and being mindful of our
                  everyday habits.
                </p>
                <p>
                  Sunnah inspires the way we think about our products and the little rituals around
                  them.
                </p>
                <p>
                  We want to bring that inspiration into modern routines, in a way that feels
                  natural and meaningful.
                </p>
                <p className="font-editorial text-2xl italic text-black sm:text-3xl">
                  Not as a trend. But as a way of thinking.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Understanding Tayyib */}
      <section className="border-b border-white/10 bg-[#141710] py-24 text-[#FAF9F4] sm:py-32">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
          <Reveal className="space-y-8 text-center">
            <p className="text-[11px] font-medium tracking-[0.26em] text-[#7EA345] uppercase">
              03 · Meaning
            </p>
            <h2 className="font-editorial text-4xl leading-[1.08] font-normal text-[#F3FADC] sm:text-5xl lg:text-6xl">
              Understanding Tayyib.
            </h2>
            <div className="mx-auto h-px w-16 bg-[#7EA345]/60" />
            <div className="mx-auto max-w-2xl space-y-5 text-base leading-[1.85] text-[#FAF9F4]/80 sm:text-lg">
              <p>Tayyib is more than a word we use to describe our products.</p>
              <p>It represents goodness, purity and wholesomeness.</p>
              <p>
                It&apos;s a reminder to be mindful of what we choose, what we create and the
                intention behind it.
              </p>
              <p>
                At Rubab Botanix, this is the thought we want to carry into every batch we make.
              </p>
            </div>
            <p className="pt-2 font-editorial text-2xl italic text-[#F3FADC] sm:text-3xl">
              Goodness in ingredients. Intention in every bar.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 4. The craft behind cold process soap */}
      <section className="border-b border-black/10 bg-[#FAF9F4] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="space-y-6 lg:col-span-7">
              <p className="text-[11px] font-medium tracking-[0.24em] text-[#5B7A2C] uppercase">
                04 · Method
              </p>
              <h2 className="font-editorial text-4xl leading-[1.1] font-medium text-black sm:text-5xl">
                The craft behind cold process soap.
              </h2>
              <div className="space-y-4 text-base leading-[1.85] text-black/80 sm:text-[17px]">
                <p>
                  Soap is something most of us use every single day. Yet, we rarely stop to think
                  about how it&apos;s made or what&apos;s actually in it.
                </p>
                <p>We wanted to look at this everyday essential a little differently.</p>
                <p>
                  That&apos;s why we work with the traditional cold process method, taking time to
                  understand our ingredients, select our oils and create small batches of handmade
                  soaps.
                </p>
                <p className="font-editorial text-2xl italic text-black sm:text-3xl">
                  No unnecessary additions just to make an ingredient list look impressive. Every
                  ingredient should have a reason to be there.
                </p>
              </div>
            </Reveal>

            <div className="lg:col-span-5">
              <Reveal delay={0.1}>
                <ParallaxFrame
                  src={siteConfig.assets.botanicalRawOils}
                  alt="Olive oil, raw shea butter, activated charcoal powder, rosemary, and olive sprigs on natural linen"
                  className="aspect-[4/5] w-full border border-black/12 bg-[#EAE4D3]"
                  offset={18}
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Meet the founder */}
      <section className="bg-[#F3FADC]/55 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="space-y-4 lg:col-span-5">
              <p className="text-[11px] font-medium tracking-[0.24em] text-[#5B7A2C] uppercase">
                05 · Meet the Founder
              </p>
              <h2 className="font-editorial text-4xl leading-[1.1] font-medium text-black sm:text-5xl">
                A little about the person behind the bars.
              </h2>
              <div className="pt-2">
                <div className="h-px w-20 bg-[#7EA345]" />
              </div>
              <p className="text-xs tracking-[0.16em] text-black/55 uppercase">
                Ume Rubab — Founder, Rubab Botanix
              </p>
            </Reveal>

            <Reveal delay={0.1} className="space-y-6 lg:col-span-7">
              <div className="space-y-4 text-base leading-[1.85] text-black/80 sm:text-[17px]">
                <p>
                  I&apos;m Ume Rubab, a physiotherapist who found herself falling in love with the
                  art and science of soapmaking.
                </p>
                <p>
                  What started as an interest gradually became something I wanted to understand
                  more deeply — the ingredients, the process and the thought behind everyday
                  essentials.
                </p>
                <p>
                  Rubab Botanix became a way to bring together my curiosity, creativity and the
                  values I wanted my brand to stand for.
                </p>
                <p>I&apos;m still learning, experimenting and growing with every batch.</p>
                <p className="font-editorial text-2xl italic text-black sm:text-3xl">
                  And I&apos;m glad you&apos;re here to be part of it.
                </p>
              </div>

              <div className="pt-4">
                <Link
                  to="/shop"
                  className="group inline-flex items-center gap-3 border border-black bg-black px-7 py-4 text-xs font-medium tracking-[0.16em] text-[#F3FADC] uppercase transition-all duration-300 hover:border-[#5B7A2C] hover:bg-[#5B7A2C] hover:text-white"
                >
                  <span>Explore our soaps</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </EditorialPageTransition>
  );
}
