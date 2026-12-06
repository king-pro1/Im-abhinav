import { motion } from 'motion/react';
import { SKILLS_DATA } from '../data';
import { navigateToRoute } from '../lib/routing';

const FOCUS_DOMAINS = [
  {
    index: '01',
    title: 'Artificial Intelligence',
    description: 'Intelligent conversational agents, low-latency voice interfaces, and grounded reasoning pipelines.',
  },
  {
    index: '02',
    title: 'Machine Learning',
    description: 'Applied NLP classification, vector retrieval, and practical inference optimization.',
  },
  {
    index: '03',
    title: 'Full Stack Engineering',
    description: 'Resilient APIs, typed React applications, PostgreSQL data models, and low-latency state sync.',
  },
  {
    index: '04',
    title: 'Interface Craft',
    description: 'Minimal typography, clean optical hierarchy, hardware-accelerated transitions, zero clutter.',
  },
  {
    index: '05',
    title: 'Android Development',
    description: 'Offline-first mobile packages engineered natively with Kotlin, Jetpack Compose, and Room.',
  },
  {
    index: '06',
    title: 'Web Performance & SEO',
    description: 'Clean HTML5 routing, Schema.org knowledge graphs, and sub-second bundle delivery.',
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-24 px-5 sm:px-8 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Minimal Editorial Heading */}
        <div className="max-w-3xl mb-16">
          <p className="text-xs font-medium tracking-wide text-[var(--text-secondary)] mb-3">
            Philosophy &amp; Practice
          </p>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[var(--text-primary)] mb-5">
            Engineering with quiet precision.
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            Every product should feel effortless to use and dependable under load—combining clear architectural boundaries with restrained, tactile interfaces.
          </p>
        </div>

        {/* Bento Grid: Philosophy + Core Disciplines */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-16">
          {/* Featured Philosophy Bento Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 rounded-3xl apple-card p-8 sm:p-10 flex flex-col justify-between min-h-[340px]"
          >
            <div className="space-y-5">
              <span className="text-xs font-medium text-[var(--text-secondary)]">
                Design Ethos
              </span>
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)] leading-snug">
                Simplicity is the ultimate sophistication.
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                From native Android apps to full-stack AI workspaces, every detail is stripped down to what genuinely serves the user.
              </p>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Author of{' '}
                <a
                  href="/books"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToRoute('/books');
                  }}
                  className="text-[var(--accent)] hover:underline font-medium"
                >
                  FROM FAITH TO FACTS
                </a>{' '}
                and{' '}
                <a
                  href="/books"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToRoute('/books');
                  }}
                  className="text-[var(--accent)] hover:underline font-medium"
                >
                  NOT MARKS, I WROTE CODE
                </a>
                .
              </p>
            </div>

            <div className="pt-6 mt-8 border-t border-[var(--border-subtle)] flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold text-[var(--text-primary)]">Abhinav Kumar Singh</div>
                <div className="text-xs text-[var(--text-secondary)]">Software Architect &amp; Author</div>
              </div>
              <a
                href="/books"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToRoute('/books');
                }}
                className="text-xs font-medium text-[var(--accent)] hover:underline"
              >
                Read Books &rarr;
              </a>
            </div>
          </motion.div>

          {/* 6-Tile Clean Focus Domains Bento Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {FOCUS_DOMAINS.map((domain, index) => (
              <motion.div
                key={domain.title}
                id={`focus-domain-${index}`}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: index * 0.04, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-3xl apple-card p-6 sm:p-7 flex flex-col justify-between"
              >
                <span className="text-xs font-mono text-[var(--text-tertiary)] mb-4 block">
                  {domain.index}
                </span>
                <div>
                  <h3 className="text-base sm:text-lg font-semibold tracking-tight text-[var(--text-primary)] mb-2">
                    {domain.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {domain.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Core Technical Proficiencies Bento Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {SKILLS_DATA.map((category, idx) => (
            <motion.div
              key={category.name}
              id={`skill-category-${idx}`}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-3xl apple-card p-7"
            >
              <div className="pb-4 mb-5 border-b border-[var(--border-subtle)] flex items-baseline justify-between">
                <h3 className="text-sm font-semibold tracking-tight text-[var(--text-primary)]">
                  {category.name}
                </h3>
                <span className="text-xs font-mono text-[var(--text-tertiary)]">
                  0{idx + 1}
                </span>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-[var(--text-primary)] font-medium">{skill.name}</span>
                      <span className="text-[var(--text-secondary)] font-mono">{skill.proficiency}%</span>
                    </div>
                    <div className="h-[2px] w-full bg-[var(--border-subtle)] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[var(--text-primary)] rounded-full transition-all duration-700"
                        style={{ width: `${skill.proficiency}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
