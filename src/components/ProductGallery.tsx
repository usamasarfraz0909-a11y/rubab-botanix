import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { ProductImage } from '../data/products';
import { EDITORIAL_EASE } from '../utils/motion';

interface ProductGalleryProps {
  images: ProductImage[];
  productName: string;
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentImage = images[activeIndex] ?? images[0];

  return (
    <div className="space-y-4">
      {/* Main Image Frame */}
      <div className="relative aspect-[4/5] w-full overflow-hidden border border-black/12 bg-[#EAE4D3]">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentImage.src + activeIndex}
            src={currentImage.src}
            alt={currentImage.alt || productName}
            initial={{ opacity: 0.35, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.35 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            style={{ objectPosition: currentImage.objectPosition ?? 'center center' }}
            className="h-full w-full object-cover"
          />
        </AnimatePresence>

        {currentImage.caption && (
          <div className="absolute right-0 bottom-0 left-0 border-t border-black/10 bg-[#FAF9F4]/88 px-4 py-2.5 backdrop-blur-sm">
            <p className="text-xs tracking-wide text-black/75">{currentImage.caption}</p>
          </div>
        )}
      </div>

      {/* Thumbnail Strip */}
      {images.length > 1 && (
        <div
          className="grid grid-cols-3 gap-3 sm:grid-cols-4"
          role="group"
          aria-label={`${productName} gallery thumbnails`}
        >
          {images.map((image, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={`${image.src}-${index}`}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`View image ${index + 1}: ${image.caption ?? productName}`}
                aria-pressed={isActive}
                className={`relative aspect-square overflow-hidden border transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black ${
                  isActive
                    ? 'border-black ring-1 ring-black'
                    : 'border-black/15 opacity-70 hover:opacity-100'
                }`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  style={{ objectPosition: image.objectPosition ?? 'center center' }}
                  className="h-full w-full object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
