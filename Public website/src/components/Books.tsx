import { useState } from 'react';
import { BOOKS_DATA } from '../data';
import { Book } from '../types';
import BookCard from './BookCard';
import EmbedReader from './EmbedReader';

export default function Books() {
  const [activeBook, setActiveBook] = useState<Book | null>(null);

  return (
    <section id="books-section" className="py-24 px-5 sm:px-8 max-w-7xl mx-auto">
      <div className="max-w-3xl mb-12">
        <p className="text-xs font-medium tracking-wide text-[var(--text-secondary)] mb-3">
          Open-Access Publications
        </p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] leading-[1.06] text-[var(--text-primary)] mb-5">
          Books &amp; Writings.
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
          Read <strong>FROM FAITH TO FACTS</strong> and <strong>NOT MARKS, I WROTE CODE</strong> 100% free online via the in-page reader or Kotobee Digital Library.
        </p>
      </div>

      <div className="space-y-8">
        {BOOKS_DATA.map((book) => (
          <BookCard key={book.id} book={book} onOpenReader={setActiveBook} />
        ))}
      </div>

      {activeBook && <EmbedReader book={activeBook} onClose={() => setActiveBook(null)} />}
    </section>
  );
}
