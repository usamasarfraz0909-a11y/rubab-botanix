import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { ContactForm } from '../components/ContactForm';
import { InstagramIcon } from '../components/Icons';
import { EditorialPageTransition, Reveal } from '../components/MotionPrimitives';
import { PageSEO } from '../components/PageSEO';
import { siteConfig } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function ContactPage() {
  const directWhatsAppUrl = buildWhatsAppUrl(siteConfig.contact.welcomeMessage);

  return (
    <EditorialPageTransition>
      <PageSEO
        title="Contact & Ordering — Rubab Botanix"
        description="Get in touch with Rubab Botanix via WhatsApp or email to ask about our handmade cold process soaps, ingredients, or placing an order."
      />

      {/* Header */}
      <section className="border-b border-black/10 bg-[#F3FADC]/65 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Reveal className="max-w-3xl space-y-5">
            <p className="text-[11px] font-medium tracking-[0.26em] text-[#5B7A2C] uppercase">
              Contact &amp; Ordering
            </p>
            <h1 className="font-editorial text-4xl leading-[1.06] font-medium text-black sm:text-6xl">
              We&apos;d love to hear from you.
            </h1>
            <p className="text-base leading-relaxed text-black/80 sm:text-lg">
              Have a question about our soaps, ingredients, or placing an order? We&apos;re just a
              message away.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-[#FAF9F4] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Left: Direct Channels */}
            <Reveal className="space-y-8 lg:col-span-5">
              <div className="space-y-3">
                <h2 className="font-editorial text-3xl font-medium text-black">
                  Direct conversations
                </h2>
                <p className="text-sm leading-relaxed text-black/75">
                  All orders and personal enquiries are handled directly so we can assist you with
                  care.
                </p>
              </div>

              {/* Direct WhatsApp Card */}
              <div className="space-y-4 border border-black/15 bg-[#F3FADC]/60 p-6">
                <div className="flex items-center gap-2.5 text-xs font-medium tracking-[0.18em] text-[#5B7A2C] uppercase">
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Ordering &amp; Enquiries</span>
                </div>
                <p className="font-editorial text-2xl font-medium text-black">
                  {siteConfig.contact.whatsappLocal}
                </p>
                <p className="text-xs leading-relaxed text-black/70">
                  Start a direct WhatsApp chat on mobile or WhatsApp Web.
                </p>
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 border border-black bg-black px-5 py-3.5 text-xs font-medium tracking-[0.15em] text-[#F3FADC] uppercase transition-colors hover:border-[#5B7A2C] hover:bg-[#5B7A2C] hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              {/* Email & Instagram */}
              <div className="divide-y divide-black/12 border-y border-black/12">
                <div className="py-5">
                  <p className="text-[11px] font-medium tracking-[0.2em] text-black/55 uppercase">
                    Email
                  </p>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="mt-1.5 inline-flex items-center gap-2 text-base font-medium text-black transition-colors hover:text-[#5B7A2C]"
                  >
                    <Mail className="h-4 w-4 text-[#7EA345]" />
                    <span>{siteConfig.contact.email}</span>
                  </a>
                </div>

                <div className="py-5">
                  <p className="text-[11px] font-medium tracking-[0.2em] text-black/55 uppercase">
                    Instagram
                  </p>
                  {siteConfig.contact.instagramUrl ? (
                    <a
                      href={siteConfig.contact.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-2 text-base font-medium text-black transition-colors hover:text-[#5B7A2C]"
                    >
                      <InstagramIcon className="h-4 w-4 text-[#7EA345]" />
                      <span>{siteConfig.contact.instagramHandle ?? 'Instagram'}</span>
                      <ArrowUpRight className="h-4 w-4 opacity-60" />
                    </a>
                  ) : (
                    <div className="mt-1.5 flex items-center gap-2 text-sm text-black/65">
                      <InstagramIcon className="h-4 w-4 text-[#7EA345]" />
                      <span>Instagram link placeholder — official handle coming soon.</span>
                    </div>
                  )}
                </div>
              </div>
            </Reveal>

            {/* Right: Validated WhatsApp Enquiry Form */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="border border-black/12 bg-[#F5F2E9]/65 p-6 sm:p-10">
                <div className="mb-8 space-y-2 border-b border-black/10 pb-6">
                  <h2 className="font-editorial text-3xl font-medium text-black">
                    Send us a message
                  </h2>
                  <p className="text-sm leading-relaxed text-black/70">
                    Fill in your details below and we&apos;ll format your enquiry neatly for
                    WhatsApp so you can reach us right away.
                  </p>
                </div>

                <ContactForm />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </EditorialPageTransition>
  );
}
