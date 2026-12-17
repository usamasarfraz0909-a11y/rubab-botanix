export interface SiteConfig {
  brandName: string;
  tagline: string;
  brandStatement: string;
  footerTagline: string;
  closingStatement: string;
  copyright: string;
  contact: {
    email: string;
    whatsappLocal: string;
    whatsappInternational: string;
    whatsappBaseUrl: string;
    /**
     * Configure Instagram URL & handle here when ready.
     * Keep null until an official handle is confirmed so no username is invented.
     */
    instagramUrl: string | null;
    instagramHandle: string | null;
    welcomeMessage: string;
  };
  assets: {
    heroSoaps: string;
    heroBotanicalShadows: string;
    sunnahOliveWater: string;
    botanicalRawOils: string;
    monogram: string;
  };
}

export const siteConfig: SiteConfig = {
  brandName: 'RUBAB BOTANIX',
  tagline: 'Sunnah-inspired. Modern edition.',
  brandStatement: 'Made with intention. Inspired by Sunnah.',
  footerTagline: 'Handmade cold process soaps. Made with intention.',
  closingStatement: 'Goodness in ingredients. Intention in every bar.',
  copyright: '© 2026 Rubab Botanix. All rights reserved.',
  contact: {
    email: 'Rubabbotanixxx@gmail.com',
    whatsappLocal: '03075632440',
    whatsappInternational: '923075632440',
    whatsappBaseUrl: 'https://wa.me/923075632440',
    instagramUrl: 'https://www.instagram.com/rubab_botanix?jplx=cWgwbGJudDM4cm5t',
    instagramHandle: '@rubab_botanix',
    welcomeMessage: `Assalamu Alaikum! 🌿
Thank you for reaching out to Rubab Botanix.
We're happy to hear from you! Your message is important to us. We'll get back to you shortly.
Until then, stay blessed! 🤍
Rubab Botanix — Sunnah-inspired. Modern edition.`,
  },
  assets: {
    heroSoaps: '/images/lifestyle/hero-soaps.jpg',
    heroBotanicalShadows: '/images/lifestyle/hero-botanical-shadows.jpg',
    sunnahOliveWater: '/images/lifestyle/sunnah-olive-water.jpg',
    botanicalRawOils: '/images/ingredients/botanical-raw-oils.jpg',
    monogram: '/images/logo/rubab-monogram.svg',
  },
};
