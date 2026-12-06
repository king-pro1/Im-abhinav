import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { fetchSiteConfig } from '../lib/supabaseClient';
import { navigateToRoute } from '../lib/routing';

const DEFAULT_AVATAR = '/images/Developer-image.jpeg';

export default function Hero() {
  const [avatarUrl, setAvatarUrl] = useState<string>(DEFAULT_AVATAR);
  const [badgeText, setBadgeText] = useState<string>('Software Architect & AI Developer');

  useEffect(() => {
    fetchSiteConfig('hero_avatar_url', DEFAULT_AVATAR).then((url) => {
      if (url && (url.includes('AVvXsEicDjas') || url.includes('ChatGPT%20Image%20Jul%207'))) {
        setAvatarUrl(DEFAULT_AVATAR);
      } else {
        setAvatarUrl(url || DEFAULT_AVATAR);
      }
    });
    fetchSiteConfig('hero_badge_text', 'Software Architect & AI Developer').then(setBadgeText);
  }, []);

  const navigateTo = (target: string) => {
    navigateToRoute(target);
  };

  return (
    <section
      id="hero"
      className="relative pt-28 pb-20 sm:pt-36 sm:pb-28 px-5 sm:px-8 max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="text-xs sm:text-sm font-medium tracking-wide text-[var(--text-secondary)] mb-5"
          >
            Abhinav Kumar Singh &middot; {badgeText}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-6xl lg:text-[64px] font-semibold tracking-[-0.035em] leading-[1.04] text-[var(--text-primary)] mb-6"
          >
            Crafting fast, private software.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="text-base sm:text-xl text-[var(--text-secondary)] leading-relaxed max-w-2xl mb-10 font-normal"
          >
            Independent software architect and author. Creator of{' '}
            <a
              href="/svain-ai"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/svain-ai');
              }}
              className="text-[var(--text-primary)] font-medium hover:text-[var(--accent)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors"
            >
              SVAIN AI
            </a>
            , <span className="text-[var(--text-primary)] font-medium">Zoya AI</span>,{' '}
            <span className="text-[var(--text-primary)] font-medium">Gallery Club</span>, and{' '}
            <span className="text-[var(--text-primary)] font-medium">Era Browser</span>—alongside open-access books{' '}
            <span className="text-[var(--text-primary)]">FROM FAITH TO FACTS</span> and{' '}
            <span className="text-[var(--text-primary)]">NOT MARKS, I WROTE CODE</span>.
          </motion.p>

          {/* Primary Apple Pill Actions */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-3.5"
          >
            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/services');
              }}
              className="apple-btn-primary px-6 py-3 rounded-full text-sm font-medium cursor-pointer"
            >
              Explore Services
            </a>

            <a
              href="/apps"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/apps');
              }}
              className="apple-btn-secondary px-6 py-3 rounded-full text-sm font-medium cursor-pointer"
            >
              Native Apps &rarr;
            </a>

            <a
              href="/books"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/books');
              }}
              className="text-sm font-medium text-[var(--accent)] hover:underline px-3 py-3 cursor-pointer"
            >
              Read Free Books &rarr;
            </a>

            <a
              href="https://blog.im-abhinav.site/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline px-3 py-3 cursor-pointer inline-flex items-center gap-1"
            >
              Journal ↗
            </a>
          </motion.div>
        </div>

        {/* Right Studio Portrait Frame */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-[380px] rounded-3xl apple-card p-3 overflow-hidden"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-square bg-[var(--bg-elevated)]">
              <img
                id="hero-avatar-image"
                src={avatarUrl}
                alt="Abhinav Kumar Singh — AI Developer, Full Stack Engineer and Author"
                title="Abhinav Kumar Singh Portrait"
                referrerPolicy="no-referrer"
                loading="eager"
                width="400"
                height="400"
                onError={() => setAvatarUrl(DEFAULT_AVATAR)}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
            <div className="px-2 pt-4 pb-2 flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold text-[var(--text-primary)] tracking-tight">
                  Abhinav Kumar Singh
                </div>
                <div className="text-xs text-[var(--text-secondary)]">
                  India &middot; Remote Worldwide
                </div>
              </div>
              <a
                href="/achievements"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/achievements');
                }}
                className="text-xs font-medium text-[var(--accent)] hover:underline"
              >
                Credentials &rarr;
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Hairline Minimal Metrics Strip */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="mt-20 pt-10 border-t border-[var(--border-subtle)] grid grid-cols-2 lg:grid-cols-4 gap-8"
      >
        <div>
          <div className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">3 Releases</div>
          <div className="text-xs text-[var(--text-secondary)] mt-1">Native Android APKs</div>
        </div>
        <div>
          <div className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">2 Books</div>
          <div className="text-xs text-[var(--text-secondary)] mt-1">Open Access on Kotobee</div>
        </div>
        <div>
          <div className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">Google Cloud</div>
          <div className="text-xs text-[var(--text-secondary)] mt-1">
            Vision &amp; Speech Certified &middot;{' '}
            <a
              href="https://www.skills.google/public_profiles/64913447-ea55-4cdb-9020-48521e02e5ef"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--accent)] hover:underline"
            >
              Verify ↗
            </a>
          </div>
        </div>
        <div>
          <div className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">Finalist</div>
          <div className="text-xs text-[var(--text-secondary)] mt-1">Smart India Hackathon 2026</div>
        </div>
      </motion.div>
    </section>
  );
}
