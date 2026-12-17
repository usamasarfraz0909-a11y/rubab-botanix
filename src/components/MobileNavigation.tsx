import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { EDITORIAL_EASE } from '../utils/motion';
import { InstagramIcon } from './Icons';

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: Array<{ label: string; to: string }>;
}

export function MobileNavigation({ isOpen, onClose, navItems }: MobileNavigationProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-50 flex flex-col bg-[#F3FADC] text-black lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-black/10 px-6 py-5">
            <NavLink
              to="/"
              onClick={onClose}
              className="font-editorial text-xl font-medium tracking-[0.18em] text-black uppercase"
            >
              {siteConfig.brandName}
            </NavLink>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="flex h-11 w-11 items-center justify-center border border-black/15 bg-white/60 text-black transition-colors hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Mobile primary" className="flex flex-1 flex-col justify-between px-6 py-10">
            <ul className="space-y-2">
              {navItems.map((item, idx) => (
                <motion.li
                  key={item.to}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + idx * 0.06, duration: 0.45, ease: EDITORIAL_EASE }}
                >
                  <NavLink
                    to={item.to}
                    onClick={onClose}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `flex items-center justify-between border-b border-black/10 py-4 font-editorial text-3xl transition-colors ${
                        isActive ? 'text-[#5B7A2C] italic' : 'text-black hover:text-[#5B7A2C]'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-5 w-5 opacity-50" />
                  </NavLink>
                </motion.li>
              ))}
            </ul>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.34, duration: 0.45, ease: EDITORIAL_EASE }}
              className="space-y-5 pt-8"
            >
              <NavLink
                to="/shop"
                onClick={onClose}
                className="flex w-full items-center justify-between bg-black px-6 py-4 text-sm font-medium tracking-[0.14em] text-[#F3FADC] uppercase transition-colors hover:bg-[#5B7A2C]"
              >
                <span>Explore Collection</span>
                <ArrowRight className="h-4 w-4" />
              </NavLink>
              <div className="flex items-center justify-between gap-4">
                <div className="space-y-1 text-xs tracking-wide text-black/70">
                  <p className="font-medium text-black">{siteConfig.tagline}</p>
                  <p>{siteConfig.brandStatement}</p>
                </div>
                {siteConfig.contact.instagramUrl && (
                  <a
                    href={siteConfig.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow Rubab Botanix on Instagram"
                    className="flex h-11 w-11 shrink-0 items-center justify-center border border-black/20 bg-white/70 text-black transition-colors hover:border-black hover:bg-black hover:text-white"
                  >
                    <InstagramIcon className="h-5 w-5" />
                  </a>
                )}
              </div>
            </motion.div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
