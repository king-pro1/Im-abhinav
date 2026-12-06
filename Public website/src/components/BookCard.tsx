import { useState } from 'react';
import { Book } from '../types';
import { BookOpen, Download, ExternalLink } from 'lucide-react';

interface BookCardProps {
  book: Book;
  onOpenReader: (book: Book) => void;
}

export default function BookCard({ book, onOpenReader }: BookCardProps) {
  const [showChapters, setShowChapters] = useState(false);
  const isFaithToFacts = book.id === 'from-faith-to-facts';
  const primaryCoverSrc = book.coverImage;
  const fallbackCoverSrc = isFaithToFacts
    ? '/images/faith_to_facts_cover.jpg'
    : '/images/cover_thumb.jpg';

  return (
    <article className="rounded-3xl apple-card p-6 sm:p-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-4 flex flex-col items-center">
          <div className="w-full max-w-[260px] aspect-[2/3] rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-2xl group">
            <img
              id={`book-cover-image-${book.id}`}
              src={primaryCoverSrc}
              alt={`${book.title}: ${book.subtitle} — Book Cover by Abhinav Kumar Singh`}
              title={`${book.title} by ${book.author}`}
              referrerPolicy="no-referrer"
              loading="eager"
              width="400"
              height="600"
              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                if (target.src !== fallbackCoverSrc) {
                  target.src = fallbackCoverSrc;
                }
              }}
            />
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-[11px] font-mono text-[var(--text-secondary)]">
            <span className="px-3 py-1 rounded-full bg-[var(--bg-inset)] border border-[var(--border-subtle)]">
              Kotobee ID {isFaithToFacts ? '169244' : '166710'}
            </span>
            {book.publishedDate && (
              <span className="px-3 py-1 rounded-full bg-[var(--bg-inset)] border border-[var(--border-subtle)]">
                {book.publishedDate}
              </span>
            )}
          </div>
        </div>

        <div className="lg:col-span-8 space-y-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-[var(--accent)]">
              Free Open-Access Edition
            </span>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)] mt-1">
              {book.title}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-1">
              {book.subtitle} &middot; By {book.author}
            </p>
          </div>

          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {book.description}
          </p>

          <div className="space-y-2">
            <div className="text-[11px] font-mono uppercase text-[var(--text-tertiary)]">
              Key Highlights
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[var(--text-primary)]">
              {book.highlights.map((hl, idx) => (
                <li key={idx} className="p-3 rounded-2xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] leading-relaxed">
                  {hl}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenReader(book)}
              className="apple-btn-primary px-6 py-3 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>Read Free In-Page</span>
            </button>

            <a
              href={book.readLink}
              target="_blank"
              rel="noopener noreferrer"
              className="apple-btn-secondary px-5 py-3 rounded-full text-xs sm:text-sm font-medium inline-flex items-center gap-2"
            >
              <span>Kotobee Library</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            {book.pdfUrl && (
              <a
                href={book.pdfUrl}
                download
                className="apple-btn-secondary px-5 py-3 rounded-full text-xs sm:text-sm font-medium inline-flex items-center gap-2"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Offline Text</span>
              </a>
            )}
          </div>

          {book.chapters && book.chapters.length > 0 && (
            <div className="pt-4 border-t border-[var(--border-subtle)]">
              <button
                type="button"
                onClick={() => setShowChapters((v) => !v)}
                className="text-xs font-medium text-[var(--accent)] hover:underline cursor-pointer"
              >
                {showChapters ? 'Hide Chapters' : `Explore ${book.chapters.length} Chapters`} &rarr;
              </button>

              {showChapters && (
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {book.chapters.map((ch) => (
                    <div
                      key={ch.number}
                      className="p-3 rounded-2xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] text-xs"
                    >
                      <div className="font-mono text-[10px] text-[var(--accent)]">
                        Chapter {ch.number}
                      </div>
                      <div className="font-semibold text-[var(--text-primary)] mt-0.5">
                        {ch.title}
                      </div>
                      <div className="text-[var(--text-secondary)] mt-0.5">{ch.desc}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
