import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { InstagramIcon } from './Icons';

export function Footer() {
  const whatsappDirectUrl = buildWhatsAppUrl(siteConfig.contact.welcomeMessage);

  return (
    <footer className="border-t border-black/12 bg-[#141710] text-[#FAF9F4]">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-12 border-b border-white/12 pb-14 md:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-4 md:col-span-5">
            <Link to="/" className="inline-block">
              <span className="font-editorial text-2xl font-medium tracking-[0.2em] text-[#F3FADC] uppercase sm:text-3xl">
                {siteConfig.brandName}
              </span>
            </Link>
            <p className="font-editorial text-lg italic text-[#F3FADC]/90">
              {siteConfig.tagline}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[#FAF9F4]/70">
              {siteConfig.footerTagline}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="space-y-4 md:col-span-3">
            <h2 className="text-[11px] font-medium tracking-[0.22em] text-[#7EA345] uppercase">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-[#FAF9F4]/80 transition-colors hover:text-[#F3FADC]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className="text-[#FAF9F4]/80 transition-colors hover:text-[#F3FADC]">
                  Shop
                </Link>
              </li>
              <li>
                <Link
                  to="/our-philosophy"
                  className="text-[#FAF9F4]/80 transition-colors hover:text-[#F3FADC]"
                >
                  Our Philosophy
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-[#FAF9F4]/80 transition-colors hover:text-[#F3FADC]"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Social / Contact Column */}
          <div className="space-y-4 md:col-span-4">
            <h2 className="text-[11px] font-medium tracking-[0.22em] text-[#7EA345] uppercase">
              Connect &amp; Ordering
            </h2>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 text-[#FAF9F4]/85 transition-colors hover:text-[#F3FADC]"
                >
                  <MessageCircle className="h-4 w-4 text-[#7EA345]" />
                  <span>WhatsApp: {siteConfig.contact.whatsappLocal}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="group inline-flex items-center gap-2.5 text-[#FAF9F4]/85 transition-colors hover:text-[#F3FADC]"
                >
                  <Mail className="h-4 w-4 text-[#7EA345]" />
                  <span>{siteConfig.contact.email}</span>
                </a>
              </li>
              <li>
                {siteConfig.contact.instagramUrl ? (
                  <a
                    href={siteConfig.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 text-[#FAF9F4]/85 transition-colors hover:text-[#F3FADC]"
                  >
                    <InstagramIcon className="h-4 w-4 text-[#7EA345]" />
                    <span>{siteConfig.contact.instagramHandle ?? 'Instagram'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-50" />
                  </a>
                ) : (
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2.5 text-[#FAF9F4]/60 transition-colors hover:text-[#F3FADC]"
                  >
                    <InstagramIcon className="h-4 w-4 text-[#7EA345]" />
                    <span>Instagram (Coming soon)</span>
                  </Link>
                )}
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-xs text-[#FAF9F4]/60 sm:flex-row sm:items-center">
          <p className="font-editorial text-base italic text-[#F3FADC]/90">
            &ldquo;{siteConfig.closingStatement}&rdquo;
          </p>
          <p>{siteConfig.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
