import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { APPS_DATA } from '../data';
import { AppItem } from '../types';
import { navigateToRoute } from '../lib/routing';

export default function Apps() {
  const [selectedAppId, setSelectedAppId] = useState<string>('gallery-club');
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [shareError, setShareError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'features' | 'specs' | 'install'>('overview');

  const currentApp: AppItem = APPS_DATA.find((app) => app.id === selectedAppId) || APPS_DATA[0];
  const otherApps: AppItem[] = APPS_DATA.filter((app) => app.id !== currentApp.id);

  const handleDownloadClick = (id: string) => {
    setDownloadingId(id);
    setShareError(null);
    setTimeout(() => setDownloadingId(null), 4000);
  };

  const handleShareLink = async (url: string, id: string) => {
    const fullUrl = `${window.location.origin}${url}`;
    setShareError(null);
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2500);
    } catch {
      setShareError(`Unable to access clipboard. Copy manually: ${fullUrl}`);
    }
  };

  const getAppLogo = (appId: string) => {
    return APPS_DATA.find((a) => a.id === appId)?.logoUrl || '/images/galleryclub-logo.png';
  };


  return (
    <section id="apps-section" className="py-24 px-5 sm:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="max-w-3xl mb-12">
        <p className="text-xs font-medium tracking-wide text-[var(--text-secondary)] mb-3">
          Native Android Software
        </p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] leading-[1.06] text-[var(--text-primary)] mb-5">
          Apps &amp; Mobile Utilities.
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
          High-frame-rate native Android releases engineered with Kotlin, Jetpack Compose, and offline-first architecture. Zero cloud telemetry.{' '}
          <a
            href="/svain-ai"
            onClick={(e) => {
              e.preventDefault();
              navigateToRoute('/svain-ai');
            }}
            className="text-[var(--accent)] hover:underline font-medium whitespace-nowrap"
          >
            Looking for Windows desktop AI? SVAIN AI &rarr;
          </a>
        </p>

        {/* Minimal Segmented Switcher */}
        <div className="mt-8 inline-flex flex-wrap p-1 rounded-full bg-[var(--bg-inset)] border border-[var(--border-subtle)] gap-1">
          {APPS_DATA.map((app) => {
            const isSelected = app.id === currentApp.id;
            return (
              <button
                key={app.id}
                id={`btn-select-app-${app.id}`}
                onClick={() => {
                  setActiveTab('overview');
                }}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer flex items-center gap-2 ${
                  isSelected
                    ? 'apple-btn-primary shadow-sm'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span>{app.name}</span>
                <span className="opacity-60 font-mono text-[10px]">{app.version}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Flagship Product Showcase Bento Card */}
      <motion.div
        key={currentApp.id}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-3xl apple-card p-6 sm:p-10 lg:p-12 mb-14"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Clean Studio App Artwork */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="w-full max-w-[300px] aspect-square rounded-3xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 shadow-2xl">
              <img
                id={`${currentApp.id}-official-logo`}
                src={getAppLogo(currentApp.id)}
                alt={`${currentApp.name} — Official ${currentApp.fileType} App Logo by Abhinav Kumar Singh`}
                title={`${currentApp.name} Official Logo`}
                referrerPolicy="no-referrer"
                loading="eager"
                width="400"
                height="400"
                className="w-full h-full object-cover rounded-2xl transition-transform duration-500 hover:scale-[1.02]"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  if (currentApp.logoUrl && !target.src.includes(currentApp.logoUrl)) {
                    target.src = currentApp.logoUrl;
                  }
                }}
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-[11px] font-mono text-[var(--text-secondary)]">
              <span className="px-3 py-1 rounded-full bg-[var(--bg-inset)] border border-[var(--border-subtle)]">
                {currentApp.id === 'gallery-club' ? '60/120 FPS Native' : '60 FPS'}
              </span>
              <span className="px-3 py-1 rounded-full bg-[var(--bg-inset)] border border-[var(--border-subtle)]">
                {currentApp.fileSize}
              </span>
              <span className="px-3 py-1 rounded-full bg-[var(--bg-inset)] border border-[var(--border-subtle)]">
                100% Offline
              </span>
            </div>
          </div>

          {/* Right Column: Specifications & Downloads */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-[var(--text-tertiary)] mb-3">
                <span className="uppercase tracking-wider text-[var(--accent)] font-medium">
                  {currentApp.badge || 'Official Android Release'}
                </span>
                <span>&middot;</span>
                <span>{currentApp.version}</span>
                <span>&middot;</span>
                <span>{currentApp.fileType}</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)]">
                {currentApp.name}
              </h2>
              <p className="mt-1.5 text-base text-[var(--text-secondary)]">
                {currentApp.tagline}
              </p>
            </div>

            {/* Minimal Tabs */}
            <div className="flex items-center space-x-2 border-b border-[var(--border-subtle)] pb-3 overflow-x-auto no-scrollbar">
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'features', label: 'Features' },
                { id: 'specs', label: 'Tech Specs' },
                { id: 'install', label: 'Install Guide' },
              ].map((t) => (
                <button
                  key={t.id}
                  id={`tab-app-${t.id}`}
                  onClick={() => setActiveTab(t.id as any)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                    activeTab === t.id
                      ? 'apple-btn-primary'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="min-h-[160px]">
              <AnimatePresence mode="wait">
                {activeTab === 'overview' && (
                  <motion.div
                    key="tab-overview"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
                      {currentApp.description}
                    </p>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {currentApp.extendedDescription}
                    </p>
                    <p className="p-4 rounded-2xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] text-xs sm:text-sm font-medium text-[var(--text-primary)]">
                      {currentApp.callToAction}
                    </p>
                  </motion.div>
                )}

                {activeTab === 'features' && (
                  <motion.div
                    key="tab-features"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                  >
                    {currentApp.highlights.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-2xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] leading-relaxed"
                      >
                        {item}
                      </div>
                    ))}
                  </motion.div>
                )}

                {activeTab === 'specs' && (
                  <motion.div
                    key="tab-specs"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                  >
                    {Object.entries(currentApp.specs).map(([key, val]) => (
                      <div
                        key={key}
                        className="p-3.5 rounded-2xl bg-[var(--bg-inset)] border border-[var(--border-subtle)]"
                      >
                        <div className="text-[10px] font-mono uppercase text-[var(--text-tertiary)]">
                          {key}
                        </div>
                        <div className="text-xs font-medium text-[var(--text-primary)] mt-1">
                          {val}
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}

                {activeTab === 'install' && (
                  <motion.div
                    key="tab-install"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-3 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed"
                  >
                    <p>
                      1. Download the signed <strong className="text-[var(--text-primary)]">{currentApp.downloadFilename}</strong> package ({currentApp.fileSize}).
                    </p>
                    <p>
                      2. Open the APK file on your Android device and allow installation from your browser or file manager if prompted.
                    </p>
                    <p>
                      3. Launch <strong className="text-[var(--text-primary)]">{currentApp.name}</strong> — runs completely offline with zero telemetry.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Download & Share Actions */}
            <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-3">
              <a
                id={`btn-download-${currentApp.id}`}
                href={currentApp.downloadUrl}
                download={currentApp.downloadFilename}
                onClick={() => handleDownloadClick(currentApp.id)}
                className="apple-btn-primary px-6 py-3 rounded-full text-xs sm:text-sm font-semibold cursor-pointer"
              >
                {downloadingId === currentApp.id ? 'Starting Download...' : `Download ${currentApp.fileType} (${currentApp.fileSize})`}
              </a>

              <button
                type="button"
                onClick={() => handleShareLink(currentApp.downloadUrl, currentApp.id)}
                className="apple-btn-secondary px-5 py-3 rounded-full text-xs sm:text-sm font-medium cursor-pointer"
              >
                {copiedId === currentApp.id ? 'Link Copied' : 'Copy Direct Link'}
              </button>
            </div>

            {shareError && (
              <p className="text-xs text-[var(--text-secondary)]">{shareError}</p>
            )}
          </div>
        </div>
      </motion.div>

      {/* Other Native Releases */}
      <div className="mb-14">
        <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[var(--text-primary)] mb-6">
          More Android Releases
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {otherApps.map((app) => (
            <article key={app.id} className="rounded-3xl apple-card p-6 sm:p-7 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <img
                    src={getAppLogo(app.id)}
                    alt={`${app.name} Official Android App Icon by Abhinav Kumar Singh`}
                    title={`${app.name} Icon`}
                    width="48"
                    height="48"
                    loading="lazy"
                    className="w-12 h-12 rounded-2xl object-cover border border-[var(--border-subtle)]"
                  />
                  <div>
                    <h4 className="text-lg font-semibold text-[var(--text-primary)]">{app.name}</h4>
                    <p className="text-xs text-[var(--text-secondary)]">
                      {app.version} &middot; {app.fileSize}
                    </p>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {app.description}
                </p>
                <ul className="space-y-1.5">
                  {app.highlights.slice(0, 3).map((hl, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-[var(--text-primary)]">
                      <span className="text-[var(--text-tertiary)] select-none">&mdash;</span>
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedAppId(app.id);
                    setActiveTab('overview');
                    document.getElementById('apps-section')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-xs font-medium text-[var(--accent)] hover:underline cursor-pointer"
                >
                  View Showcase &rarr;
                </button>

                <a
                  href={app.downloadUrl}
                  download={app.downloadFilename}
                  onClick={() => handleDownloadClick(app.id)}
                  className="apple-btn-secondary px-4 py-2 rounded-full text-xs font-medium"
                >
                  Download APK
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>


      {/* 4-Column Engineering Pillars Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { idx: '01', title: 'Instant Launch', desc: 'Zero install queues or unnecessary background overhead.' },
          { idx: '02', title: '60 / 120 FPS Fluidity', desc: 'Hardware-accelerated rendering with Jetpack Compose.' },
          { idx: '03', title: 'Minimal Design', desc: 'Crisp, photo-first layout inspired by modern mobile systems.' },
          { idx: '04', title: 'Offline Privacy', desc: 'Standalone signed APKs with zero analytics tracking.' },
        ].map((item) => (
          <div key={item.idx} className="p-6 rounded-3xl apple-card">
            <span className="text-xs font-mono text-[var(--text-tertiary)] block mb-3">{item.idx}</span>
            <h5 className="text-sm font-semibold text-[var(--text-primary)] mb-1">{item.title}</h5>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
