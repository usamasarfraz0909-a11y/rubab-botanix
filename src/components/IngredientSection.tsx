import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import type { KeyIngredient } from '../data/products';
import { Reveal } from './MotionPrimitives';
import { EDITORIAL_EASE } from '../utils/motion';

interface IngredientSectionProps {
  keyIngredients: KeyIngredient[];
  fullIngredients: string;
  whoThisIsFor: string[];
}

export function IngredientSection({
  keyIngredients,
  fullIngredients,
  whoThisIsFor,
}: IngredientSectionProps) {
  const [ingredientsOpen, setIngredientsOpen] = useState(true);

  return (
    <div className="space-y-16">
      {/* Who This Soap Is For */}
      <Reveal className="grid grid-cols-1 gap-8 border-t border-black/12 pt-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-[11px] font-medium tracking-[0.22em] text-[#5B7A2C] uppercase">
            Thoughtful Formulation
          </p>
          <h2 className="mt-2 font-editorial text-3xl font-medium text-black sm:text-4xl">
            Who this soap is for
          </h2>
        </div>
        <div className="lg:col-span-8">
          <ul className="divide-y divide-black/10 border-y border-black/10">
            {whoThisIsFor.map((item) => (
              <li key={item} className="flex items-start gap-4 py-4 text-base text-black/85">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7EA345]"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* Key Ingredients */}
      <Reveal className="grid grid-cols-1 gap-8 border-t border-black/12 pt-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-[11px] font-medium tracking-[0.22em] text-[#5B7A2C] uppercase">
            Oils &amp; Botanicals
          </p>
          <h2 className="mt-2 font-editorial text-3xl font-medium text-black sm:text-4xl">
            Key ingredients
          </h2>
        </div>
        <div className="lg:col-span-8">
          <div className="grid grid-cols-1 gap-px border border-black/12 bg-black/12 sm:grid-cols-2">
            {keyIngredients.map((ingredient) => (
              <div key={ingredient.name} className="bg-[#FAF9F4] p-6">
                <h3 className="font-editorial text-2xl font-medium text-black">
                  {ingredient.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-black/75">
                  {ingredient.description}
                </p>
              </div>
            ))}
          </div>

          {/* Expandable Full Ingredients Accordion */}
          <div className="mt-6 border border-black/15 bg-[#F5F2E9]/70">
            <button
              type="button"
              onClick={() => setIngredientsOpen((prev) => !prev)}
              aria-expanded={ingredientsOpen}
              className="flex w-full items-center justify-between px-6 py-4 text-left transition-colors hover:bg-[#F3FADC]/60 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-black"
            >
              <span className="text-xs font-medium tracking-[0.18em] text-black uppercase">
                Full Ingredients List
              </span>
              <ChevronDown
                className={`h-4 w-4 text-black transition-transform duration-300 ${
                  ingredientsOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            <AnimatePresence initial={false}>
              {ingredientsOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                  className="overflow-hidden"
                >
                  <p className="border-t border-black/10 px-6 py-5 text-sm leading-relaxed text-black/80">
                    {fullIngredients}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
