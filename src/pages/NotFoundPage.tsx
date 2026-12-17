import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { EditorialPageTransition } from '../components/MotionPrimitives';
import { PageSEO } from '../components/PageSEO';

export function NotFoundPage() {
  return (
    <EditorialPageTransition>
      <PageSEO
        title="Page Not Found — Rubab Botanix"
        description="The page you are looking for could not be found on Rubab Botanix."
      />
      <div className="mx-auto max-w-3xl px-5 py-28 text-center sm:px-8">
        <p className="text-xs font-medium tracking-[0.24em] text-[#5B7A2C] uppercase">404</p>
        <h1 className="mt-3 font-editorial text-5xl font-medium text-black">Page not found</h1>
        <p className="mt-4 text-base text-black/75">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 border border-black bg-black px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-[#F3FADC] uppercase transition-colors hover:bg-[#5B7A2C] hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 border border-black/25 px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-black uppercase transition-colors hover:border-black"
          >
            <span>Explore Collection</span>
          </Link>
        </div>
      </div>
    </EditorialPageTransition>
  );
}
