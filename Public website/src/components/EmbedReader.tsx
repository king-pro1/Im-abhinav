import { useState } from 'react';
import { Book } from '../types';
import { X, ExternalLink } from 'lucide-react';

interface EmbedReaderProps {
  book: Book;
  onClose: () => void;
}

export default function EmbedReader({ book, onClose }: EmbedReaderProps) {
  const [mode, setMode] = useState<'embed' | 'summary'>('embed');

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl h-[85vh] rounded-3xl apple-card bg-[var(--bg-elevated)] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-[var(--text-primary)]">
              {book.title}
            </h3>
            <p className="text-xs text-[var(--text-secondary)]">{book.subtitle}</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMode(mode === 'embed' ? 'summary' : 'embed')}
              className="apple-btn-secondary px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer"
            >
              {mode === 'embed' ? 'Chapter Index' : 'Kotobee Reader'}
            </button>
            <a
              href={book.readLink}
              target="_blank"
              rel="noopener noreferrer"
              className="apple-btn-secondary px-3.5 py-1.5 rounded-full text-xs font-medium inline-flex items-center gap-1"
            >
              <span>Open Full</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close reader"
              className="p-2 rounded-full bg-[var(--bg-inset)] border border-[var(--border-subtle)] text-[var(--text-primary)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {mode === 'embed' ? (
            <iframe
              src={book.readLink}
              title={book.title}
              className="w-full h-full border-0"
              allowFullScreen
            />
          ) : (
            <div className="p-6 sm:p-8 space-y-6 max-w-3xl mx-auto">
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {book.description}
              </p>
              {book.authorNote && (
                <blockquote className="p-4 rounded-2xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] text-xs sm:text-sm text-[var(--text-primary)] italic">
                  &ldquo;{book.authorNote}&rdquo;
                </blockquote>
              )}
              {book.chapters && (
                <div className="space-y-2.5">
                  {book.chapters.map((ch) => (
                    <div
                      key={ch.number}
                      className="p-4 rounded-2xl bg-[var(--bg-inset)] border border-[var(--border-subtle)]"
                    >
                      <div className="text-[11px] font-mono text-[var(--accent)]">
                        Chapter {ch.number}
                      </div>
                      <div className="text-sm font-semibold text-[var(--text-primary)]">
                        {ch.title}
                      </div>
                      <div className="text-xs text-[var(--text-secondary)] mt-1">{ch.desc}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
