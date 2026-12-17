import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { EditorialPageTransition } from '../components/MotionPrimitives';
import { PageSEO } from '../components/PageSEO';
import { ProductDetails } from '../components/ProductDetails';
import { getProductBySlug } from '../data/products';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <EditorialPageTransition>
        <PageSEO
          title="Product Not Found — Rubab Botanix"
          description="The requested soap bar could not be found in the Rubab Botanix collection."
        />
        <div className="mx-auto max-w-3xl px-5 py-28 text-center sm:px-8">
          <p className="text-xs font-medium tracking-[0.22em] text-[#5B7A2C] uppercase">
            Rubab Botanix
          </p>
          <h1 className="mt-3 font-editorial text-4xl font-medium text-black sm:text-5xl">
            We couldn&apos;t find that soap bar.
          </h1>
          <p className="mt-4 text-base text-black/75">
            Explore our handmade cold process collection to view all available bars.
          </p>
          <Link
            to="/shop"
            className="mt-8 inline-flex items-center gap-2 border border-black bg-black px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-[#F3FADC] uppercase transition-colors hover:bg-[#5B7A2C] hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return to Shop</span>
          </Link>
        </div>
      </EditorialPageTransition>
    );
  }

  return (
    <EditorialPageTransition>
      <PageSEO
        title={`${product.name} (${product.subtitle}) — Rubab Botanix`}
        description={`${product.cardDescription} Handmade cold process soap in Pakistan by Rubab Botanix.`}
      />
      <ProductDetails key={product.id} product={product} />
    </EditorialPageTransition>
  );
}
