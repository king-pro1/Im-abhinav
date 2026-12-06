import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ACHIEVEMENTS_DATA } from '../data';
import { Achievement } from '../types';
import { fetchCertificates } from '../lib/supabaseClient';
import { navigateToRoute } from '../lib/routing';
import { ExternalLink, X } from 'lucide-react';

function resolveCertificateImage(id: string, title: string): string {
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

export default function VerifiedCertificates() {
  const [certs, setCerts] = useState<Achievement[]>(
    ACHIEVEMENTS_DATA.filter((a) => Boolean(a.imageUrl))
  );
  const [selectedCert, setSelectedCert] = useState<Achievement | null>(null);

  useEffect(() => {
    fetchCertificates(ACHIEVEMENTS_DATA).then((rows) => {
      setCerts(rows.filter((a) => Boolean(a.imageUrl || a.verificationUrl)));
    });
  }, []);

  return (
    <section
      id="verified-certificates"
      className="py-24 px-5 sm:px-8 border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[var(--text-secondary)] mb-3">
              Credentials &amp; Verification
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
              Verified Certificates.
            </h2>
          </div>
          <a
            href="/achievements"
            onClick={(e) => {
              e.preventDefault();
              navigateToRoute('/achievements');
            }}
            className="text-xs font-medium text-[var(--accent)] hover:underline"
          >
            View All Credentials &rarr;
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {certs.slice(0, 4).map((cert) => (
            <article key={cert.id} className="rounded-3xl apple-card p-5 flex flex-col justify-between">
              <div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="w-full aspect-[4/3] rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-elevated)] flex items-center justify-center p-2.5 mb-5 cursor-pointer group/img"
                >
                  <img
                    src={cert.imageUrl || resolveCertificateImage(cert.id, cert.title)}
                    alt={`${cert.title} — ${cert.issuer} Credential awarded to Abhinav Kumar Singh`}
                    title={cert.title}
                    width="640"
                    height="480"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-contain transition-transform duration-500 group-hover/img:scale-[1.03]"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = resolveCertificateImage(cert.id, cert.title);
                    }}
                  />
                </button>

                <div className="text-xs font-medium text-[var(--text-secondary)] mb-1">
                  {cert.issuer}
                </div>
                <h3 className="text-sm font-semibold text-[var(--text-primary)] leading-snug mb-2">
                  {cert.title}
                </h3>
              </div>

              <div className="pt-3 mt-4 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs text-[var(--text-secondary)]">
                <span>{cert.date}</span>
                {cert.verificationUrl && (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--accent)] hover:underline inline-flex items-center gap-1"
                  >
                    Verify
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex flex-col items-center justify-center p-4"
            onClick={() => setSelectedCert(null)}
          >
            <button
              type="button"
              onClick={() => setSelectedCert(null)}
              aria-label="Close certificate preview"
              className="absolute top-5 right-5 z-20 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <motion.div
              initial={{ scale: 0.97, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.97, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-4xl rounded-3xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 sm:p-6 flex flex-col items-center justify-center max-h-[75vh] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedCert.imageUrl || resolveCertificateImage(selectedCert.id, selectedCert.title)}
                alt={`${selectedCert.title} — ${selectedCert.issuer} Official Credential`}
                title={selectedCert.title}
                width="960"
                height="720"
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[65vh] object-contain rounded-xl"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = resolveCertificateImage(selectedCert.id, selectedCert.title);
                }}
              />
            </motion.div>

            <div className="relative z-10 w-full max-w-2xl text-center mt-4 space-y-2 px-4">
              <h3 className="text-white font-semibold text-base tracking-tight">
                {selectedCert.title}
              </h3>
              <p className="text-xs text-neutral-400">
                {selectedCert.issuer} &middot; {selectedCert.date}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
