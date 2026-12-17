import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, Menu } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { InstagramIcon } from './Icons';
import { MobileNavigation } from './MobileNavigation';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Our Philosophy', to: '/our-philosophy' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const headerClasses = scrolled
    ? 'bg-[#FAF9F4]/92 backdrop-blur-md border-b border-black/10 shadow-[0_1px_0_rgba(0,0,0,0.04)]'
    : isHome
      ? 'bg-transparent border-b border-black/8'
      : 'bg-[#FAF9F4]/85 backdrop-blur-sm border-b border-black/10';

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${headerClasses}`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
          {/* Left: Wordmark */}
          <NavLink
            to="/"
            className="group flex flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
          >
            <span className="font-editorial text-xl font-semibold tracking-[0.2em] text-black uppercase sm:text-2xl">
              {siteConfig.brandName}
            </span>
            <span className="hidden text-[10px] tracking-[0.22em] text-[#5B7A2C] uppercase sm:block">
              Sunnah-inspired · Modern edition
            </span>
          </NavLink>

          {/* Centre: Desktop Navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex xl:gap-10">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 text-xs font-medium tracking-[0.16em] uppercase transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black ${
                    isActive
                      ? 'text-black after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-[#7EA345]'
                      : 'text-black/70 hover:text-black'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right: Instagram Icon, Explore Collection CTA & Mobile Menu Button */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {siteConfig.contact.instagramUrl && (
              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Rubab Botanix on Instagram"
                title={`Instagram (${siteConfig.contact.instagramHandle ?? 'Rubab Botanix'})`}
                className="flex h-10 w-10 items-center justify-center border border-black/15 bg-white/70 text-black transition-colors duration-300 hover:border-black hover:bg-[#F3FADC] hover:text-[#5B7A2C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
            )}

            <NavLink
              to="/shop"
              className="hidden items-center gap-2 border border-black bg-black px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-[#F3FADC] uppercase transition-all duration-300 hover:border-[#5B7A2C] hover:bg-[#5B7A2C] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black sm:inline-flex"
            >
              <span>Explore Collection</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </NavLink>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center border border-black/15 bg-white/70 text-black transition-colors hover:border-black hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        navItems={NAV_ITEMS}
      />
    </>
  );
}
