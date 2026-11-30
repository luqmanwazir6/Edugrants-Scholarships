import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { Button } from '@/components/ui/Button';

export function NotFoundPage() {
  return (
    <PublicLayout>
      <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
        <span className="rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-1.5 text-xs font-bold text-[#1D4ED8]">
          404 · Page Not Found
        </span>
        <h1 className="mt-4 text-3xl font-extrabold text-[#102A43] sm:text-4xl">
          We couldn&apos;t find that page
        </h1>
        <p className="mt-2 text-sm text-[#334155] sm:text-base">
          The page you&apos;re looking for may have moved. Head back home or explore
          verified scholarships.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link to="/">
            <Button leftIcon={<ArrowLeft className="h-4 w-4" />}>
              Back to Home
            </Button>
          </Link>
          <Link to="/apply">
            <Button variant="outline">Start Application</Button>
          </Link>
        </div>
      </div>
    </PublicLayout>
  );
}
