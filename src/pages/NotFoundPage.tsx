import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';

export function NotFoundPage() {
  return (
    <div className="bg-surface min-h-[65vh] flex items-center justify-center px-4 py-20">
      <PageMeta
        title="Page Not Found"
        description="The page you requested could not be found."
      />
      <div className="max-w-md text-center space-y-5">
        <p className="font-serif text-7xl font-bold text-on-tertiary-container tabular-nums">
          404
        </p>
        <h1 className="font-serif text-3xl font-bold text-primary">
          Page not found
        </h1>
        <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
          The page you are looking for might have been moved or no longer exists. Explore our bespoke collections or return home.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="min-h-[46px] inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/furniture"
            className="min-h-[46px] inline-flex items-center justify-center px-6 py-2.5 rounded-lg border border-outline-variant text-primary text-sm font-semibold hover:bg-surface-container transition-colors"
          >
            Browse Catalogue
          </Link>
        </div>
      </div>
    </div>
  );
}
