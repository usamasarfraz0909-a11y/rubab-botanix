import { siteConfig } from '../data/siteConfig';
import { ParallaxFrame, Reveal } from './MotionPrimitives';

export function BrandIntroduction() {
  return (
    <section className="border-b border-black/10 bg-[#FAF9F4] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Raw Botanical Ingredients Still-Life Image Column */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            <Reveal>
              <ParallaxFrame
                src={siteConfig.assets.botanicalRawOils}
                alt="Golden olive oil in a ceramic bowl, raw ivory shea butter curls, activated charcoal powder, and fresh rosemary and olive sprigs on natural linen"
                className="aspect-[4/5] w-full border border-black/12 bg-[#EAE4D3]"
                offset={22}
              />
              <p className="mt-3 text-[11px] tracking-[0.16em] text-black/55 uppercase">
                Traditional cold process method · Raw oils &amp; botanicals
              </p>
            </Reveal>
          </div>

          {/* Copy Column */}
          <Reveal delay={0.1} className="order-1 space-y-8 lg:order-2 lg:col-span-7 lg:pl-6">
            <div className="space-y-4">
              <p className="text-[11px] font-medium tracking-[0.24em] text-[#5B7A2C] uppercase">
                Intentional Simplicity
              </p>
              <h2 className="font-editorial text-4xl leading-[1.1] font-medium text-black sm:text-5xl">
                A little more thought behind your everyday soap.
              </h2>
            </div>

            <div className="space-y-5 text-base leading-[1.8] text-black/80 sm:text-[17px]">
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
              <p className="font-editorial text-2xl leading-snug italic text-black">
                No unnecessary additions just to make an ingredient list look impressive. Every
                ingredient should have a reason to be there.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
