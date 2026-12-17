import { useEffect } from 'react';

interface PageSEOProps {
  title: string;
  description: string;
}

export function PageSEO({ title, description }: PageSEOProps) {
  useEffect(() => {
    document.title = title;

    const updateMeta = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) {
        el.setAttribute('content', content);
      }
    };

    updateMeta('meta[name="description"]', description);
    updateMeta('meta[property="og:title"]', title);
    updateMeta('meta[property="og:description"]', description);
  }, [title, description]);

  return null;
}
