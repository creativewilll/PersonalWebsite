import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MetaTags } from '../components/seo/MetaTags';
import { siteUrl } from '../lib/siteUrl';

export function NotFoundPage({ missingSlug }: { missingSlug?: string }) {
  const location = useLocation();
  const canonicalPath = location.pathname || '/404';
  const missingCopy = missingSlug
    ? location.pathname.startsWith('/websites')
      ? `No website case study was found for "${missingSlug}".`
      : `We couldn't find "${missingSlug}" — it may have been moved or renamed.`
    : 'That URL is not on this site. Check the address or head back to the homepage.';

  return (
    <main className="min-h-screen pt-32 pb-20">
      <MetaTags
        title={missingSlug ? `No page for ${missingSlug}` : 'Page not found'}
        description={
          missingSlug
            ? `There is no page for the slug "${missingSlug}" on williamspurlock.com.`
            : 'This page does not exist on williamspurlock.com.'
        }
        url={siteUrl(canonicalPath)}
        canonical={siteUrl(canonicalPath)}
        robots="noindex, follow"
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-purple-600 mb-4">404</p>
        <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight">
          {missingSlug ? `Page not found: ${missingSlug}` : 'Page not found'}
        </h1>
        <p className="text-lg text-gray-600 mb-10">
          {missingCopy}
        </p>
        <div className="flex flex-col items-center gap-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold transition-colors"
          >
            Back to home
          </Link>
          <nav aria-label="Elsewhere on this site" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
            <Link to="/websites/" className="underline underline-offset-2 font-medium text-purple-700">
              Websites
            </Link>
            <Link to="/projects/" className="underline underline-offset-2 font-medium text-purple-700">
              Projects
            </Link>
            <Link to="/blog/" className="underline underline-offset-2 font-medium text-purple-700">
              Blog
            </Link>
          </nav>
        </div>
      </div>
    </main>
  );
}
