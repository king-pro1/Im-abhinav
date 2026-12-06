import { ChevronRight, ArrowRight, Download, Clock } from 'lucide-react';
import {
  SVAIN_AI_PRODUCT,
  SVAIN_INSTALLER_CONFIG,
  SVAIN_NEURAL_CORES,
} from '../data/svainAiData';
import { navigateToRoute } from '../lib/routing';

export default function SvainAiProjectDetailPage() {
  const isInstallerReady =
    SVAIN_INSTALLER_CONFIG.status === 'ready' && Boolean(SVAIN_INSTALLER_CONFIG.installerUrl);

  return (
    <article id="svain-ai-project-detail" className="py-20 sm:py-24 px-5 sm:px-8 max-w-7xl mx-auto">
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
        <a
          href="/projects"
          onClick={(e) => {
            e.preventDefault();
            navigateToRoute('/projects');
          }}
          className="hover:text-[var(--text-primary)] transition-colors"
        >
          Projects
        </a>
        <ChevronRight className="w-3.5 h-3.5 text-[var(--text-tertiary)]" aria-hidden="true" />
        <span className="text-[var(--text-primary)] font-medium" aria-current="page">
          SVAIN AI
        </span>
      </nav>

      {/* Case Study Header */}
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2.5">
            <img
              src={SVAIN_AI_PRODUCT.iconPath}
              alt="SVAIN AI Official Desktop Icon"
              width="32"
              height="32"
              loading="eager"
              className="w-8 h-8 rounded-lg border border-[var(--border-subtle)] object-cover"
            />
            <p className="text-xs font-medium tracking-wide text-[var(--text-secondary)]">
              Project Case Study &middot; Desktop AI
            </p>
          </div>

          <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[var(--text-primary)]">
            SVAIN AI — Local AI Workspace Architecture.
          </h1>

          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl">
            <strong className="text-[var(--text-primary)] font-semibold">SVAIN AI</strong> ({SVAIN_AI_PRODUCT.fullName}) is a standalone Windows desktop application by{' '}
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigateToRoute('/');
              }}
              className="text-[var(--accent)] hover:underline"
            >
              {SVAIN_AI_PRODUCT.developer}
            </a>{' '}
            designed to run compact neural cores locally without terminal setup or external AI API keys.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="/svain-ai"
              onClick={(e) => {
                e.preventDefault();
                navigateToRoute('/svain-ai');
              }}
              className="apple-btn-primary px-6 py-3 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              {isInstallerReady ? <Download className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
              <span>Official SVAIN AI Download Page</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="/projects"
              onClick={(e) => {
                e.preventDefault();
                navigateToRoute('/projects');
              }}
              className="apple-btn-secondary px-5 py-3 rounded-full text-xs sm:text-sm font-medium cursor-pointer"
            >
              All Projects
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-3xl apple-card p-3 overflow-hidden">
            <div className="rounded-2xl overflow-hidden aspect-video bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
              <img
                src={SVAIN_AI_PRODUCT.localImagePath}
                alt="SVAIN AI Windows Desktop Architecture and Neural Cores by Abhinav Kumar Singh"
                title="SVAIN AI Project Overview"
                width="1200"
                height="675"
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Two Clean Architecture Cards */}
      <section aria-labelledby="project-architecture-heading" className="mb-14 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-3xl apple-card p-7 space-y-3">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--accent)]">
            Runtime &amp; Core Lifecycle
          </span>
          <h2 id="project-architecture-heading" className="text-xl font-semibold text-[var(--text-primary)]">
            Internal Runtime &amp; In-App Core Manager
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
            Built as a standalone Windows <code className="font-mono text-[var(--text-primary)]">.exe</code> application that manages its inference runtime internally and lets users download, verify, and install neural cores right inside the GUI.
          </p>
        </div>

        <div className="rounded-3xl apple-card p-7 space-y-3">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--accent)]">
            Desktop Workspace
          </span>
          <h2 className="text-xl font-semibold text-[var(--text-primary)]">
            Streaming, File Context &amp; Themes
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
            Combines persistent local conversation history, real-time tokens-per-second telemetry, code and document attachments, Dark/Light themes, and an optional live-synced developer profile.
          </p>
        </div>
      </section>

      {/* Supported Neural Cores */}
      <section aria-labelledby="project-cores-heading" className="mb-14">
        <h2
          id="project-cores-heading"
          className="text-xl sm:text-2xl font-semibold tracking-tight text-[var(--text-primary)] mb-6"
        >
          Supported Neural Cores
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {SVAIN_NEURAL_CORES.map((core) => (
            <div key={core.id} className="rounded-3xl apple-card p-6 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-[var(--accent)]">{core.role}</span>
                <span className="text-[var(--text-tertiary)]">
                  {core.parameters} &middot; {core.approxSize}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-[var(--text-primary)]">{core.name}</h3>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{core.summary}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="pt-8 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--text-secondary)]">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigateToRoute('/');
          }}
          className="hover:text-[var(--text-primary)] transition-colors"
        >
          &larr; Back to {SVAIN_AI_PRODUCT.developer} Portfolio
        </a>
        <a
          href="/svain-ai"
          onClick={(e) => {
            e.preventDefault();
            navigateToRoute('/svain-ai');
          }}
          className="text-[var(--accent)] font-medium hover:underline"
        >
          Open SVAIN AI Download Page &rarr;
        </a>
      </footer>
    </article>
  );
}
