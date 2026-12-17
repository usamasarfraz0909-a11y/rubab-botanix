import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from './MotionPrimitives';

export function FounderSection() {
  return (
    <section className="border-b border-black/10 bg-[#F3FADC]/55 py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="space-y-5 lg:col-span-5">
            <p className="text-[11px] font-medium tracking-[0.24em] text-[#5B7A2C] uppercase">
              Meet Ume Rubab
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
                I&apos;m Ume Rubab, a physiotherapist who found herself falling in love with the art
                and science of soapmaking.
              </p>
              <p>
                What started as an interest gradually became something I wanted to understand more
                deeply — the ingredients, the process and the thought behind everyday essentials.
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

            <div className="pt-2">
              <Link
                to="/our-philosophy"
                className="group inline-flex items-center gap-3 border border-black bg-black px-7 py-3.5 text-xs font-medium tracking-[0.16em] text-[#F3FADC] uppercase transition-all duration-300 hover:border-[#5B7A2C] hover:bg-[#5B7A2C] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              >
                <span>Get to know us</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
