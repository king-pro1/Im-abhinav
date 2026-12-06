import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ACHIEVEMENTS_DATA } from '../data';
import { Achievement } from '../types';
import { ExternalLink, X } from 'lucide-react';

function resolveAchievementImage(id: string, title: string): string {
  const lower = title.toLowerCase();
  if (id === 'ach-cloud-vision' || lower.includes('vision')) {
    return '/images/certificates/google-cloud-vision-api-badge.png';
  }
  if (id === 'ach-cloud-speech' || lower.includes('speech')) {
    return '/images/certificates/google-cloud-speech-api-badge.png';
  }
  if (lower.includes('zoya') || lower.includes('indie')) {
    return '/images/certificates/2862026.png';
  }
  return '/images/certificates/smart-india-hackathon-finalist.jpeg';
}

export default function Achievements() {
  const [selectedAch, setSelectedAch] = useState<Achievement | null>(null);
  const [filter, setFilter] = useState<'All' | Achievement['category']>('All');

  const filtered = ACHIEVEMENTS_DATA.filter(
    (ach) => filter === 'All' || ach.category === filter
  );

  return (
    <section id="achievements" className="py-24 px-5 sm:px-8 max-w-7xl mx-auto">
      <div className="max-w-3xl mb-12">
        <p className="text-xs font-medium tracking-wide text-[var(--text-secondary)] mb-3">
          Verified Credentials &amp; Honors
        </p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] leading-[1.06] text-[var(--text-primary)] mb-5">
          Credentials &amp; Awards.
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
          Verified Google Cloud Skills Boost badges, indie AI milestones, and national hackathon recognitions.
        </p>

        <div className="mt-8 inline-flex flex-wrap p-1 rounded-full bg-[var(--bg-inset)] border border-[var(--border-subtle)] gap-1">
          {(['All', 'Certificate', 'Award'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                filter === cat
                  ? 'apple-btn-primary shadow-sm'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((ach) => (
          <article key={ach.id} className="rounded-3xl apple-card p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <button
                type="button"
                onClick={() => setSelectedAch(ach)}
                className="w-full aspect-[4/3] rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-elevated)] flex items-center justify-center p-3 mb-5 cursor-pointer group/img"
              >
                <img
                  src={ach.imageUrl || resolveAchievementImage(ach.id, ach.title)}
                  alt={`${ach.title} — ${ach.issuer} Certificate awarded to Abhinav Kumar Singh`}
                  title={ach.title}
                  width="640"
                  height="480"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-contain transition-transform duration-500 group-hover/img:scale-[1.03]"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = resolveAchievementImage(ach.id, ach.title);
                  }}
                />
              </button>

              <div className="text-xs font-medium text-[var(--text-secondary)] mb-1">
                {ach.issuer} &middot; {ach.date}
              </div>
              <h2 className="text-xl font-semibold tracking-tight text-[var(--text-primary)] mb-1">
                {ach.title}
              </h2>
              <p className="text-xs text-[var(--accent)] font-mono mb-4">{ach.subtitle}</p>
              <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)]">
                {ach.details.map((detail, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {detail}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 mt-6 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3 text-xs">
              <button
                type="button"
                onClick={() => setSelectedAch(ach)}
                className="text-[var(--accent)] font-medium hover:underline cursor-pointer"
              >
                Inspect Document &rarr;
              </button>
              {ach.verificationUrl && (
                <a
                  href={ach.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  <span>Verify</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      <AnimatePresence>
        {selectedAch && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedAch(null)}
          >
            <div
              className="w-full max-w-3xl rounded-3xl apple-card bg-[var(--bg-elevated)] p-6 sm:p-8 space-y-5 relative"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--accent)]">
                    {selectedAch.category} &middot; {selectedAch.date}
                  </span>
                  <h3 className="text-xl font-semibold text-[var(--text-primary)] mt-1">
                    {selectedAch.title}
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)]">{selectedAch.issuer}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedAch(null)}
                  aria-label="Close modal"
                  className="p-2 rounded-full bg-[var(--bg-inset)] border border-[var(--border-subtle)] text-[var(--text-primary)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3 flex items-center justify-center max-h-[45vh]">
                <img
                  src={selectedAch.imageUrl || resolveAchievementImage(selectedAch.id, selectedAch.title)}
                  alt={`${selectedAch.title} — ${selectedAch.issuer} Verification Certificate`}
                  title={selectedAch.title}
                  width="960"
                  height="720"
                  referrerPolicy="no-referrer"
                  className="max-h-[40vh] max-w-full object-contain rounded-lg"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = resolveAchievementImage(selectedAch.id, selectedAch.title);
                  }}
                />
              </div>

              {selectedAch.description && (
                <div className="p-4 rounded-2xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] text-xs sm:text-sm text-[var(--text-secondary)] whitespace-pre-line leading-relaxed max-h-[25vh] overflow-y-auto">
                  {selectedAch.description}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
