import { useState } from 'react';
import { motion } from 'motion/react';
import { Download, Clock, ChevronRight, ChevronDown, ArrowRight } from 'lucide-react';
import {
  SVAIN_AI_PRODUCT,
  SVAIN_CAPABILITIES,
  SVAIN_FAQS,
  SVAIN_INSTALLER_CONFIG,
  SVAIN_INSTALL_STEPS,
  SVAIN_NEURAL_CORES,
  SVAIN_SYSTEM_REQUIREMENTS,
} from '../data/svainAiData';
import { navigateToRoute } from '../lib/routing';
import SvainAiPreview from './SvainAiPreview';

const CORE_HIGHLIGHTS = SVAIN_CAPABILITIES.slice(0, 6);
const CONCISE_FAQS = SVAIN_FAQS.filter((f) => f.language === 'en').slice(0, 5);

export default function SvainAiDownloadPage() {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const isInstallerReady =
    SVAIN_INSTALLER_CONFIG.status === 'ready' && Boolean(SVAIN_INSTALLER_CONFIG.installerUrl);

  return (
    <article id="svain-ai-download-page" className="py-20 sm:py-24 px-5 sm:px-8 max-w-7xl mx-auto">
      {/* Minimal Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-[var(--text-secondary)]">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigateToRoute('/');
          }}
          className="hover:text-[var(--text-primary)] transition-colors"
        >
          Home
        </a>
        <ChevronRight className="w-3.5 h-3.5 text-[var(--text-tertiary)]" aria-hidden="true" />
        <span className="text-[var(--text-primary)] font-medium" aria-current="page">
          SVAIN AI
        </span>
      </nav>

      {/* Clean Hero */}
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-20">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-3">
            <img
              src={SVAIN_AI_PRODUCT.iconPath}
              alt="SVAIN AI Official Windows Desktop Application Icon"
              title="SVAIN AI Official Icon"
              width="40"
              height="40"
              loading="eager"
              className="w-10 h-10 rounded-xl border border-[var(--border-subtle)] shadow-sm object-cover"
            />
            <div className="text-xs">
              <div className="font-semibold text-[var(--text-primary)] tracking-tight">
                {SVAIN_AI_PRODUCT.name} {SVAIN_INSTALLER_CONFIG.version}
              </div>
              <div className="text-[var(--text-secondary)]">
                {SVAIN_INSTALLER_CONFIG.platform}
              </div>
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.035em] leading-[1.04] text-[var(--text-primary)]">
            Your AI. Your PC. Your Control.
          </h1>

          <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl">
            <strong className="text-[var(--text-primary)] font-medium">SVAIN AI</strong> is a standalone Windows desktop workspace for running compact local AI models on your computer without external API keys or terminal setup. {SVAIN_AI_PRODUCT.suggestedDescription}
          </p>

          <div className="pt-1 flex flex-wrap items-center gap-3.5">
            {isInstallerReady && SVAIN_INSTALLER_CONFIG.installerUrl ? (
              <a
                id="svain-ai-download-btn"
                href={SVAIN_INSTALLER_CONFIG.installerUrl}
                download={SVAIN_INSTALLER_CONFIG.expectedFilename}
                className="apple-btn-primary px-6 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>
                  Download for Windows ({SVAIN_INSTALLER_CONFIG.fileSize})
                </span>
              </a>
            ) : (
              <span
                id="svain-ai-download-pending-btn"
                className="px-6 py-3 rounded-full text-sm font-medium inline-flex items-center gap-2 bg-[var(--bg-inset)] border border-[var(--border-strong)] text-[var(--text-primary)]"
              >
                <Clock className="w-4 h-4 text-[var(--accent)]" />
                <span>Windows .exe Installer — Coming Soon</span>
              </span>
            )}

            <a
              href="/projects/svain-ai"
              onClick={(e) => {
                e.preventDefault();
                navigateToRoute('/projects/svain-ai');
              }}
              className="apple-btn-secondary px-5 py-3 rounded-full text-sm font-medium inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Architecture</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <p className="text-xs text-[var(--text-tertiary)] max-w-xl leading-relaxed">
            {SVAIN_INSTALLER_CONFIG.expectedFilename} ({SVAIN_INSTALLER_CONFIG.version} &middot; {SVAIN_INSTALLER_CONFIG.fileSize}) &middot; Chat inference runs locally on your PC; internet is only needed to download neural cores or sync your developer profile.
          </p>
        </div>

        <div className="lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl apple-card p-3 overflow-hidden"
          >
            <div className="rounded-2xl overflow-hidden aspect-video bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
              <img
                src={SVAIN_AI_PRODUCT.localImagePath}
                alt="SVAIN AI — Local AI Desktop Workspace for Windows by Abhinav Kumar Singh"
                title="SVAIN AI Windows Desktop Workspace"
                width="1200"
                height="675"
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="px-3 pt-3.5 pb-1.5 flex items-center justify-between text-xs text-[var(--text-secondary)]">
              <div className="flex items-center gap-2">
                <img
                  src={SVAIN_AI_PRODUCT.iconPath}
                  alt="SVAIN AI Application Icon"
                  width="20"
                  height="20"
                  loading="eager"
                  className="w-5 h-5 rounded-md object-cover"
                />
                <span className="font-medium text-[var(--text-primary)]">
                  {SVAIN_AI_PRODUCT.name}
                </span>
              </div>
              <span className="font-mono text-[11px]">Windows 10 / 11 &middot; {SVAIN_INSTALLER_CONFIG.fileSize}</span>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Interactive Desktop Workspace Preview */}
      <section aria-labelledby="svain-preview-heading" className="mb-20">
        <div className="max-w-2xl mb-6">
          <h2
            id="svain-preview-heading"
            className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)] mb-2"
          >
            Desktop Workspace Preview.
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Switch cores, test Dark and Light themes, and preview local token streaming.
          </p>
        </div>
        <SvainAiPreview />
      </section>

      {/* Branded Neural Cores */}
      <section aria-labelledby="svain-cores-heading" className="mb-20">
        <div className="max-w-2xl mb-8">
          <h2
            id="svain-cores-heading"
            className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)] mb-2"
          >
            Three Branded Neural Cores.
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Download and verify models directly inside the app.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {SVAIN_NEURAL_CORES.map((core) => (
            <div key={core.id} className="rounded-3xl apple-card p-6 sm:p-7 flex flex-col justify-between space-y-5">
              <div className="space-y-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--accent)] block">
                  {core.role}
                </span>
                <h3 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                  {core.name}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {core.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-mono text-[var(--text-primary)]">
                <span>{core.parameters}</span>
                <span>{core.approxSize}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Capabilities & Setup (Clean 2-Column Bento) */}
      <section aria-labelledby="svain-setup-heading" className="mb-20 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 rounded-3xl apple-card p-7 sm:p-8 space-y-5">
          <h2
            id="svain-setup-heading"
            className="text-xl sm:text-2xl font-semibold tracking-tight text-[var(--text-primary)]"
          >
            Built for Simplicity
          </h2>
          <ul className="space-y-3.5">
            {CORE_HIGHLIGHTS.map((cap) => (
              <li key={cap.id} className="text-xs sm:text-sm leading-relaxed">
                <span className="font-semibold text-[var(--text-primary)]">{cap.title}</span>
                <span className="text-[var(--text-secondary)]"> — {cap.description}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6 rounded-3xl apple-card p-7 sm:p-8 space-y-6">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
            Setup &amp; Requirements
          </h2>

          <div className="space-y-3">
            {SVAIN_INSTALL_STEPS.map((item) => (
              <div key={item.step} className="flex gap-3 text-xs sm:text-sm">
                <span className="font-mono text-[var(--accent)] shrink-0">{item.step}</span>
                <div>
                  <span className="font-medium text-[var(--text-primary)]">{item.title}: </span>
                  <span className="text-[var(--text-secondary)]">{item.description}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-[var(--border-subtle)] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {SVAIN_SYSTEM_REQUIREMENTS.map((req) => (
              <div key={req.label}>
                <div className="font-mono text-[10px] uppercase text-[var(--text-tertiary)]">
                  {req.label}
                </div>
                <div className="text-[var(--text-primary)] font-medium mt-0.5">{req.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clean Minimal FAQ */}
      <section aria-labelledby="svain-faq-heading" className="mb-16">
        <h2
          id="svain-faq-heading"
          className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)] mb-6"
        >
          Frequently Asked Questions
        </h2>

        <div className="rounded-3xl apple-card divide-y divide-[var(--border-subtle)] overflow-hidden">
          {CONCISE_FAQS.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left text-sm font-medium text-[var(--text-primary)] cursor-pointer hover:bg-[var(--bg-card-hover)] transition-colors"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[var(--text-secondary)] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Quiet Attribution Strip */}
      <footer className="pt-8 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--text-secondary)]">
        <span>
          Developed by{' '}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateToRoute('/');
            }}
            className="text-[var(--text-primary)] font-medium hover:underline"
          >
            {SVAIN_AI_PRODUCT.developer}
          </a>
        </span>
        <div className="flex items-center gap-5">
          <a
            href="/projects/svain-ai"
            onClick={(e) => {
              e.preventDefault();
              navigateToRoute('/projects/svain-ai');
            }}
            className="text-[var(--accent)] hover:underline"
          >
            SVAIN AI Project Case Study &rarr;
          </a>
          <a
            href="/projects"
            onClick={(e) => {
              e.preventDefault();
              navigateToRoute('/projects');
            }}
            className="hover:text-[var(--text-primary)] transition-colors"
          >
            All Projects
          </a>
        </div>
      </footer>
    </article>
  );
}
