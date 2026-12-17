export type WeightOption = '90g' | '110g';

export interface ProductVariant {
  weight: WeightOption;
  /**
   * Final selling price in PKR.
   * Set to null when awaiting confirmation (e.g., 90g Charcoal Unscented) so ordering is disabled without inventing a price.
   */
  price: number | null;
  /**
   * Optional original crossed-out price if genuine discount is supplied later.
   * Leave null/undefined unless genuinely provided.
   */
  originalPrice?: number | null;
  available: boolean;
  priceNote?: string;
}

export interface ProductImage {
  src: string;
  alt: string;
  caption?: string;
  isPlaceholder?: boolean;
  objectPosition?: string;
}

export interface KeyIngredient {
  name: string;
  description: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  cardDescription: string;
  description: string[];
  images: ProductImage[];
  variants: ProductVariant[];
  whoThisIsFor: string[];
  keyIngredients: KeyIngredient[];
  usageSteps: string[];
  storageNote: string;
  fullIngredients: string;
}

export const products: Product[] = [
  {
    id: 'rb-unscented-goat-milk',
    slug: 'unscented-goat-milk',
    name: 'Unscented Goat Milk Soap',
    subtitle: 'Fragrance-Free Cleansing Bar',
    cardDescription:
      'Simple, unscented and thoughtfully made for those who prefer their everyday soap without added fragrance.',
    description: [
      'Some things are better kept simple.',
      'Our Unscented Goat Milk Soap is made for those who prefer a cleansing bar without added fragrance. Made in small batches using the traditional cold process method, it brings together goat milk and a blend of carefully selected oils.',
      'No added perfume, no essential oils. Just a simple bar for your everyday cleansing routine.',
      'Inspired by Sunnah. Made with intention.',
      'Bringing the values of cleanliness, simplicity and Tayyib into the everyday essentials we make.',
    ],
    images: [
      {
        src: '/images/products/unscented-goat-milk.jpg',
        alt: 'Rubab Botanix Unscented Goat Milk Soap bars arranged with fresh rosemary and eucalyptus on weathered wood',
        caption: 'Unscented Goat Milk Soap — Plain cream cold process bars',
        objectPosition: 'center center',
      },
      {
        src: '/images/lifestyle/hero-soaps.jpg',
        alt: 'Small-batch handmade cold process soaps stacked outdoors with botanicals',
        caption: 'Small-batch cold process collection',
        objectPosition: 'center center',
      },
      {
        src: '/images/ingredients/botanical-raw-oils.jpg',
        alt: 'Raw cold-process soapmaking ingredients: golden olive oil, unrefined shea butter, rosemary, and olive sprigs on natural linen',
        caption: 'Thoughtfully selected oils & botanicals',
        objectPosition: 'center center',
      },
    ],
    variants: [
      {
        weight: '90g',
        price: 1349,
        originalPrice: null,
        available: true,
      },
      {
        weight: '110g',
        price: 1499,
        originalPrice: null,
        available: true,
      },
    ],
    whoThisIsFor: [
      'Those who prefer fragrance-free cleansing products.',
      'People who enjoy a simple, minimal bathing routine.',
      'People who prefer gentle-feeling cleansing products.',
      'People who are sensitive to added fragrance.',
      'Those who prefer creamy-lathering soap bars.',
    ],
    keyIngredients: [
      {
        name: 'Goat Milk',
        description:
          'An ingredient traditionally used in soapmaking, contributing to the character and creamy feel of the finished bar.',
      },
      {
        name: 'Olive Oil',
        description: 'A staple in traditional soapmaking, valued for its mild-feeling cleansing profile.',
      },
      {
        name: 'Shea Butter',
        description: 'Adds to the conditioning character of the soap formulation.',
      },
      {
        name: 'Coconut Oil',
        description: 'Helps create a rich, bubbly lather.',
      },
      {
        name: 'Castor Oil',
        description: 'Helps support a creamy, stable lather.',
      },
    ],
    usageSteps: [
      'Wet your hands and the soap bar.',
      'Work the bar between your hands or over a washcloth to create a lather.',
      'Gently cleanse your skin.',
      'Rinse thoroughly with water.',
    ],
    storageNote: 'Allow the soap to dry between uses on a well-draining soap dish.',
    fullIngredients:
      'Goat milk, olive oil, coconut oil, shea butter, sunflower oil, castor oil and sodium hydroxide (used in the soapmaking process).',
  },
  {
    id: 'rb-goat-milk-charcoal',
    slug: 'goat-milk-charcoal',
    name: 'Goat Milk & Activated Charcoal Soap',
    subtitle: 'Unscented Charcoal Cleansing Bar',
    cardDescription:
      'A combination of goat milk and activated charcoal, thoughtfully brought together in an everyday cleansing bar.',
    description: [
      'A little charcoal, a little goat milk and a lot of thought behind one everyday essential.',
      'Inspired by Sunnah. Made with intention.',
      'Bringing the values of cleanliness, simplicity and Tayyib into the everyday essentials we make.',
      "This handmade cold process soap combines goat milk with activated charcoal to create a distinctive dark cleansing bar. It's made for those who enjoy charcoal-based soaps but prefer to skip added fragrance.",
      'The combination brings together the creamy character of our goat milk soap base and the familiar addition of activated charcoal.',
    ],
    images: [
      {
        src: '/images/products/goat-milk-charcoal.jpg',
        alt: 'Rubab Botanix Goat Milk and Activated Charcoal swirled black and cream handmade soap bar',
        caption: 'Goat Milk & Activated Charcoal Soap — Black and cream swirl',
        objectPosition: 'center center',
      },
      {
        src: '/images/lifestyle/hero-soaps.jpg',
        alt: 'Small-batch handmade cold process soaps stacked outdoors with botanicals',
        caption: 'Small-batch cold process collection',
        objectPosition: 'center center',
      },
      {
        src: '/images/ingredients/botanical-raw-oils.jpg',
        alt: 'Raw cold-process soapmaking ingredients: golden olive oil, unrefined shea butter, rosemary, and olive sprigs on natural linen',
        caption: 'Thoughtfully selected oils & botanicals',
        objectPosition: 'center center',
      },
    ],
    variants: [
      {
        weight: '90g',
        price: null,
        originalPrice: null,
        available: false,
        priceNote: 'Price coming soon',
      },
      {
        weight: '110g',
        price: 1499,
        originalPrice: null,
        available: true,
      },
    ],
    whoThisIsFor: [
      'Those who prefer unscented cleansing bars.',
      'People who enjoy charcoal-based soaps.',
      'Those who prefer fragrance-free bathing products.',
      'People looking for a simple everyday cleansing bar.',
      'Anyone who prefers a fragrance-free bathing routine.',
    ],
    keyIngredients: [
      {
        name: 'Goat Milk',
        description: 'Traditionally used in soapmaking and contributes to the creamy character of the soap.',
      },
      {
        name: 'Activated Charcoal',
        description:
          'Gives the bar its distinctive dark appearance and is a popular addition in charcoal cleansing products.',
      },
      {
        name: 'Olive Oil',
        description: 'A traditional soapmaking oil used in our base formulation.',
      },
      {
        name: 'Coconut Oil',
        description: 'Helps create a bubbly lather.',
      },
      {
        name: 'Shea Butter',
        description: 'Contributes to the conditioning character of the soap.',
      },
      {
        name: 'Castor Oil',
        description: 'Helps support a creamy lather.',
      },
    ],
    usageSteps: [
      'Wet your skin and the soap bar.',
      'Work the bar into a lather between your hands.',
      'Gently massage the lather over your skin.',
      'Rinse thoroughly with water.',
    ],
    storageNote: 'Keep the bar somewhere dry between uses to help it last longer.',
    fullIngredients:
      'Goat milk, olive oil, coconut oil, shea butter, sunflower oil, castor oil, activated charcoal and sodium hydroxide (used in the soapmaking process).',
  },
  {
    id: 'rb-scented-goat-milk-charcoal',
    slug: 'scented-goat-milk-charcoal',
    name: 'Scented Goat Milk & Activated Charcoal Soap',
    subtitle: 'Coconut Essential Oil',
    cardDescription:
      'Our goat milk and charcoal combination, with added fragrance for those who enjoy a scented cleansing experience.',
    description: [
      'A little charcoal, creamy goat milk and the familiar aroma of coconut.',
      'Our Scented Goat Milk & Activated Charcoal Soap combines our goat milk soap base with activated charcoal and coconut essential oil.',
      "Handmade in small batches using the traditional cold process method, it's made for those who enjoy a scented cleansing bar as part of their everyday bathing routine.",
      'Inspired by Sunnah. Made with intention.',
      'Bringing the values of cleanliness, simplicity and Tayyib into the everyday essentials we make.',
    ],
    images: [
      {
        src: '/images/products/scented-goat-milk-charcoal.jpg',
        alt: 'Rubab Botanix Scented Goat Milk and Activated Charcoal Soap with coconut essential oil, swirled black and cream bar',
        caption: 'Scented Goat Milk & Activated Charcoal Soap — Coconut Essential Oil',
        objectPosition: 'center center',
      },
      {
        src: '/images/lifestyle/hero-soaps.jpg',
        alt: 'Small-batch handmade cold process soaps stacked outdoors with botanicals',
        caption: 'Small-batch cold process collection',
        objectPosition: 'center center',
      },
      {
        src: '/images/ingredients/botanical-raw-oils.jpg',
        alt: 'Raw cold-process soapmaking ingredients: golden olive oil, unrefined shea butter, rosemary, and olive sprigs on natural linen',
        caption: 'Thoughtfully selected oils & botanicals',
        objectPosition: 'center center',
      },
    ],
    variants: [
      {
        weight: '90g',
        price: 1549,
        originalPrice: null,
        available: true,
      },
      {
        weight: '110g',
        price: 1699,
        originalPrice: null,
        available: true,
      },
    ],
    whoThisIsFor: [
      'Those who enjoy coconut-scented cleansing bars.',
      'People who like charcoal-infused soaps.',
      'Those looking for a scented everyday cleansing bar.',
      'Anyone who enjoys a little fragrance in their bathing routine.',
    ],
    keyIngredients: [
      {
        name: 'Goat Milk',
        description: 'Traditionally used in soapmaking and contributes to the creamy character of the bar.',
      },
      {
        name: 'Activated Charcoal',
        description: 'Gives the soap its distinctive dark colour.',
      },
      {
        name: 'Coconut Essential Oil',
        description: 'Adds an aromatic element to the bathing experience.',
      },
      {
        name: 'Olive Oil, Shea Butter & Sunflower Oil',
        description: 'Selected oils that form part of our soap formulation.',
      },
      {
        name: 'Coconut Oil & Castor Oil',
        description: "Help create the bar's lathering characteristics.",
      },
    ],
    usageSteps: [
      'Wet your skin and the soap bar.',
      'Work it into a gentle lather.',
      'Apply the lather to your skin.',
      'Rinse thoroughly with water.',
    ],
    storageNote: 'Allow the bar to dry between uses.',
    fullIngredients:
      'Goat milk, olive oil, coconut oil, shea butter, sunflower oil, castor oil, activated charcoal, coconut essential oil and sodium hydroxide (used in the soapmaking process).',
  },
];

export function getProductBySlug(slug: string | undefined): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getDefaultAvailableVariant(product: Product): ProductVariant {
  return (
    product.variants.find((v) => v.available && v.price !== null) ?? product.variants[0]
  );
}

export function getLowestConfiguredPrice(product: Product): number | null {
  const prices = product.variants
    .map((v) => v.price)
    .filter((p): p is number => typeof p === 'number' && p > 0);
  if (prices.length === 0) return null;
  return Math.min(...prices);
}
