import React from 'react';
import { navigateToRoute } from '../lib/routing';

interface NotFoundProps {
  attemptedPath?: string;
}

export const NotFound: React.FC<NotFoundProps> = ({ attemptedPath }) => {
  const displayPath = attemptedPath || (typeof window !== 'undefined' ? window.location.pathname : '/unknown');

  return (
    <section
      aria-labelledby="not-found-heading"
      className="py-20 sm:py-28 lg:py-36 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center"
    >
      <div className="apple-card p-8 sm:p-14 rounded-3xl space-y-8">
        <div className="space-y-4">
          <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[var(--text-secondary)]">
            Error 404
          </p>
          <h1
            id="not-found-heading"
            className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.08]"
          >
            Page not found.
          </h1>
          <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-xl mx-auto leading-relaxed">
            The requested address{' '}
            <code className="px-2 py-0.5 rounded-md bg-[var(--bg-inset)] border border-[var(--border-subtle)] text-[var(--text-primary)] font-mono text-xs sm:text-sm break-all">
              {displayPath}
            </code>{' '}
            does not exist on <span className="text-[var(--text-primary)] font-medium">im-abhinav.site</span>.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href="/"
            id="not-found-home-btn"
            onClick={(e) => {
              e.preventDefault();
              navigateToRoute('about');
            }}
            className="apple-btn-primary px-6 py-3 text-sm font-medium rounded-full inline-flex items-center justify-center"
          >
            Back to Overview
          </a>
          <a
            href="/services"
            onClick={(e) => {
              e.preventDefault();
              navigateToRoute('services');
            }}
            className="apple-btn-secondary px-5 py-3 text-sm font-medium rounded-full inline-flex items-center justify-center"
          >
            Engineering Services
          </a>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              navigateToRoute('contact');
            }}
            className="apple-btn-secondary px-5 py-3 text-sm font-medium rounded-full inline-flex items-center justify-center"
          >
            Contact Abhinav
          </a>
        </div>

        <div className="pt-6 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[var(--text-secondary)]">
          <a
            href="/apps"
            onClick={(e) => {
              e.preventDefault();
              navigateToRoute('apps');
            }}
            className="hover:text-[var(--text-primary)] transition-colors"
          >
            Android Apps
          </a>
          <a
            href="/projects"
            onClick={(e) => {
              e.preventDefault();
              navigateToRoute('projects');
            }}
            className="hover:text-[var(--text-primary)] transition-colors"
          >
            Projects &amp; Sandboxes
          </a>
          <a
            href="/books"
            onClick={(e) => {
              e.preventDefault();
              navigateToRoute('books');
            }}
            className="hover:text-[var(--text-primary)] transition-colors"
          >
            Published Books
          </a>
          <a
            href="/svain-ai"
            onClick={(e) => {
              e.preventDefault();
              navigateToRoute('svain-ai');
            }}
            className="hover:text-[var(--text-primary)] transition-colors"
          >
            SVAIN AI
          </a>
        </div>
      </div>
    </section>
  );
};
