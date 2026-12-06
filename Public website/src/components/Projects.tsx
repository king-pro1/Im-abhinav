import { useState, FormEvent, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS_DATA } from '../data';
import { navigateToRoute } from '../lib/routing';
import SvainAiPreview from './SvainAiPreview';
import {
  Plus,
  Trash2,
  RefreshCw,
  Mic,
  MicOff,
  Video,
  VideoOff,
  Monitor,
} from 'lucide-react';

const TECH_HIGHLIGHTS_MAP: Record<string, string[]> = {
  'svain-ai': [
    'Standalone Windows .exe packaging with internal runtime management',
    'In-app download, verification & installation for 1B and 1.7B neural cores',
    'Local chat inference with persistent history and code/document attachments',
    'Real-time tokens-per-second telemetry with Dark & Light desktop themes',
  ],
  'zoya-ai': [
    'Integrated Google Gemini models for human-like context logic',
    'Engineered dynamic speech synthesis and voice recognition loop',
    'Maintained local state sessions for localized response storage',
    'Hardware-accelerated animations for low-latency audio feedback',
  ],
  'era-browser': [
    'Engineered Chromium core bindings for rapid page rendering',
    'Designed tab memory isolation recovering up to 45% idle RAM',
    'Integrated hardware-accelerated compositing shaders',
    'Built custom tracker-blocking and privacy guard scripts',
  ],
  'balance-planner': [
    'Crafted Kotlin & Jetpack Compose declarative UI layout',
    'Structured offline-first Room Database schemas for persistence',
    'Engineered background task scheduler loops with OS alarms',
    'Rendered clean daily productivity cycle analytics',
  ],
  'vive-link': [
    'Engineered low-latency peer-to-peer audio and video via WebRTC',
    'Bypassed firewall barriers using custom STUN/TURN ICE relays',
    'Integrated Supabase database triggers for instant state broadcasts',
    'Deployed Cloudinary proxy server for high-fidelity media assets',
  ],
};

export default function Projects() {
  const [activeProject, setActiveProject] = useState('zoya-ai');

  // --- Zoya AI Simulator ---
  const [zoyaQuery, setZoyaQuery] = useState('');
  const [zoyaResponse, setZoyaResponse] = useState('Hi Abhinav, how can I assist your engineering session today?');
  const [isZoyaThinking, setIsZoyaThinking] = useState(false);
  const [isZoyaSpeaking, setIsZoyaSpeaking] = useState(false);
  const [zoyaError, setZoyaError] = useState<string | null>(null);

  const ZOYA_PROMPTS = [
    { q: 'Tell me about your tech stacks.', r: 'Abhinav specializes in TypeScript, React, Python, Kotlin, C++, and AI.' },
    { q: 'Explain Era Browser design.', r: 'Era Browser uses tab memory isolation and hardware acceleration.' },
    { q: 'Explain Balance Planner.', r: 'An offline-first Android planner built with Kotlin, Compose, and Room DB.' },
  ];

  const getLocalZoyaReply = (prompt: string): string => {
    const matched = ZOYA_PROMPTS.find((item) => item.q.toLowerCase() === prompt.toLowerCase());
    if (matched) return matched.r;
    const lower = prompt.toLowerCase();
    if (lower.includes('contact') || lower.includes('hire') || lower.includes('price') || lower.includes('service')) {
      return 'You can reach Abhinav on WhatsApp (+91 74881 57384) or email abhinavsin963@gmail.com, or visit the Services page.';
    }
    if (lower.includes('book') || lower.includes('faith') || lower.includes('marks')) {
      return 'Abhinav authored "FROM FAITH TO FACTS" (Kotobee ID 169244) and "NOT MARKS, I WROTE CODE" (ID 166710), both free on the Books page.';
    }
    return `Processed locally in Zoya sandbox: "${prompt.trim()}" — Abhinav engineers full-stack AI apps, native Kotlin APKs, and WebRTC systems.`;
  };

  const handleZoyaQuerySubmit = async (queryText: string) => {
    if (isZoyaThinking) return;
    if (!queryText.trim()) {
      setZoyaError('Please enter a question or pick a prompt first.');
      return;
    }
    setZoyaError(null);
    setIsZoyaThinking(true);
    setZoyaQuery(queryText);

    try {
      const res = await fetch('/api/zoya/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: queryText }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('application/json')) {
        const data = await res.json();
        if (data.response) {
          setZoyaResponse(data.response);
          setIsZoyaSpeaking(true);
          return;
        }
      }
      setZoyaResponse(getLocalZoyaReply(queryText));
      setIsZoyaSpeaking(true);
    } catch {
      setZoyaResponse(getLocalZoyaReply(queryText));
      setIsZoyaSpeaking(true);
    } finally {
      setIsZoyaThinking(false);
    }
  };

  // --- Era Browser Simulator ---
  const [browserTab, setBrowserTab] = useState('portfolio');
  const [isBrowserLoading, setIsBrowserLoading] = useState(false);

  const handleBrowserTabChange = (tabId: string) => {
    if (browserTab === tabId) return;
    setIsBrowserLoading(true);
    setBrowserTab(tabId);
    setTimeout(() => setIsBrowserLoading(false), 500);
  };

  // --- Balance Planner Simulator ---
  const [todos, setTodos] = useState([
    { id: 1, text: 'Optimize Zoya voice synthesis module', completed: true, status: 'completed' },
    { id: 2, text: 'Audit Era Browser WebGL context', completed: false, status: 'overdue' },
    { id: 3, text: 'Configure database schemas and RLS rules', completed: false, status: 'pending' },
    { id: 4, text: 'Conduct Lighthouse performance benchmark', completed: true, status: 'completed' },
  ]);
  const [newTodoText, setNewTodoText] = useState('');
  const [todoFeedback, setTodoFeedback] = useState<{ type: 'error' | 'success'; message: string } | null>(null);

  const handleToggleTodo = (id: number) => {
    setTodoFeedback(null);
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed, status: !todo.completed ? 'completed' : 'pending' }
          : todo
      )
    );
  };

  const handleAddTodo = (e: FormEvent) => {
    e.preventDefault();
    if (!newTodoText.trim()) {
      setTodoFeedback({ type: 'error', message: 'Please enter a task before adding.' });
      return;
    }
    setTodos((prev) => [
      ...prev,
      { id: Date.now(), text: newTodoText.trim(), completed: false, status: 'pending' },
    ]);
    setNewTodoText('');
    setTodoFeedback({ type: 'success', message: 'Task added to Balance Planner.' });
    setTimeout(() => setTodoFeedback(null), 2500);
  };

  const handleDeleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
    setTodoFeedback({ type: 'success', message: 'Task removed.' });
    setTimeout(() => setTodoFeedback(null), 2000);
  };

  const completedCount = todos.filter((t) => t.completed).length;
  const overdueCount = todos.filter((t) => t.status === 'overdue').length;
  const productivityScore = todos.length > 0 ? Math.round((completedCount / todos.length) * 100) : 0;

  // --- Vive Link Simulator ---
  const [vibelinkRoomId] = useState('VIVE-89-COLLAB');
  const [isVibelinkConnected, setIsVibelinkConnected] = useState(true);
  const [isVibelinkMuted, setIsVibelinkMuted] = useState(false);
  const [isVibelinkCamera, setIsVibelinkCamera] = useState(true);
  const [isVibelinkScreenSharing, setIsVibelinkScreenSharing] = useState(false);
  const [vibelinkPlaybackSeconds, setVibelinkPlaybackSeconds] = useState(125);
  const [vibelinkActiveVideoTrack] = useState("Abhinav's WebRTC Traversal Tutorial");
  const [vibelinkNewMessage, setVibelinkNewMessage] = useState('');
  const [vibelinkFeedback, setVibelinkFeedback] = useState<{ type: 'error' | 'success'; message: string } | null>(null);
  const [vibelinkMessages, setVibelinkMessages] = useState([
    { user: 'Devpost Reviewer', text: 'Clean WebRTC mesh and sub-50ms state sync.', timestamp: '11:02 AM' },
    { user: 'Abhinav Kumar Singh', text: 'Row-Level Security ensures tenant isolation.', timestamp: '11:03 AM' },
    { user: 'Elena Rostova', text: 'Joined from Berlin peer node. Audio is clear.', timestamp: '11:04 AM' },
  ]);

  const vibelinkActiveUsers = [
    { name: 'Abhinav Kumar Singh', role: 'Host' },
    { name: 'Devpost Reviewer', role: 'Evaluator' },
    { name: 'Elena Rostova', role: 'Peer' },
  ];

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    if (activeProject === 'vive-link' && isVibelinkConnected) {
      interval = setInterval(() => {
        setVibelinkPlaybackSeconds((prev) => (prev + 1) % 450);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [activeProject, isVibelinkConnected]);

  return (
    <section id="projects" className="py-24 px-5 sm:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="max-w-3xl mb-12">
        <p className="text-xs font-medium tracking-wide text-[var(--text-secondary)] mb-3">
          Flagship Ecosystems
        </p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] leading-[1.06] text-[var(--text-primary)] mb-5">
          Selected Systems &amp; Sandboxes.
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
          Explore live interactive sandboxes alongside architectural specifications across AI, browsers, mobile tools, and real-time collaboration.
        </p>

        {/* Minimal Segmented Project Switcher */}
        <div className="mt-8 inline-flex flex-wrap p-1 rounded-full bg-[var(--bg-inset)] border border-[var(--border-subtle)] gap-1">
          {PROJECTS_DATA.map((proj) => {
            const active = activeProject === proj.id;
            return (
              <button
                key={proj.id}
                id={`project-tab-trigger-${proj.id}`}
                onClick={() => setActiveProject(proj.id)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                  active
                    ? 'apple-btn-primary shadow-sm'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {proj.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bento Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Project Spec Card */}
        <div className="lg:col-span-5 rounded-3xl apple-card p-7 sm:p-9 flex flex-col justify-between">
          <div>
            {PROJECTS_DATA.filter((p) => p.id === activeProject).map((proj) => (
              <div key={proj.id} className="space-y-6">
                <div>
                  <span className="text-xs font-mono text-[var(--accent)] uppercase tracking-wider">
                    {proj.subtitle}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)] mt-1">
                    {proj.title}
                  </h2>
                </div>

                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {proj.description}
                </p>

                <div className="space-y-2.5 pt-4 border-t border-[var(--border-subtle)]">
                  <span className="text-[11px] font-mono text-[var(--text-tertiary)] uppercase block">
                    Capabilities
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {proj.features.map((feat) => (
                      <div key={feat} className="flex items-start gap-2 text-xs text-[var(--text-primary)]">
                        <span className="text-[var(--text-tertiary)] select-none">&mdash;</span>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-[11px] font-mono text-[var(--text-tertiary)] uppercase block">
                    Stack
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono text-[var(--text-secondary)] bg-[var(--bg-inset)] border border-[var(--border-subtle)] px-2.5 py-0.5 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {(proj.link || proj.detailRoute || proj.downloadPageRoute) && (
                  <div className="pt-2 flex flex-wrap gap-2.5">
                    {proj.downloadPageRoute && (
                      <a
                        id={`project-download-page-link-${proj.id}`}
                        href={proj.downloadPageRoute}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateToRoute(proj.downloadPageRoute!);
                        }}
                        className="apple-btn-primary inline-flex items-center px-5 py-2.5 rounded-full text-xs font-semibold cursor-pointer"
                      >
                        {proj.downloadPageText || 'Download Page'} &rarr;
                      </a>
                    )}
                    {proj.detailRoute && (
                      <a
                        id={`project-detail-link-${proj.id}`}
                        href={proj.detailRoute}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateToRoute(proj.detailRoute!);
                        }}
                        className="apple-btn-secondary inline-flex items-center px-5 py-2.5 rounded-full text-xs font-medium cursor-pointer"
                      >
                        {proj.detailRouteText || 'Project Details'}
                      </a>
                    )}
                    {proj.link && (
                      proj.isDownload ? (
                        <a
                          id={`project-external-link-${proj.id}`}
                          href={proj.link}
                          download="Balance Planner.apk"
                          className="apple-btn-primary inline-flex items-center px-5 py-2.5 rounded-full text-xs font-semibold cursor-pointer"
                        >
                          {proj.linkText} &darr;
                        </a>
                      ) : (
                        <a
                          id={`project-external-link-${proj.id}`}
                          href={proj.link}
                          target="_blank"
                          rel="noreferrer"
                          className="apple-btn-primary inline-flex items-center px-5 py-2.5 rounded-full text-xs font-semibold cursor-pointer"
                        >
                          {proj.linkText} ↗
                        </a>
                      )
                    )}
                  </div>
                )}

                {/* Visual Preview */}
                <div className="relative rounded-2xl overflow-hidden border border-[var(--border-subtle)] aspect-video group bg-[var(--bg-elevated)]">
                  {proj.imageUrl ? (
                    <img
                      src={proj.imageUrl}
                      alt={`${proj.title} — ${proj.subtitle} by Abhinav Kumar Singh`}
                      title={`${proj.title} — ${proj.subtitle}`}
                      width="1200"
                      height="675"
                      loading="eager"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full p-5 flex flex-col justify-between font-mono text-[11px] text-[var(--text-secondary)]">
                      <div className="flex justify-between items-center border-b border-[var(--border-subtle)] pb-2.5">
                        <span className="text-[var(--text-primary)]">Kotlin Room Sandbox</span>
                        <span>v2.4</span>
                      </div>
                      <div className="space-y-1">
                        <div className="text-[var(--text-tertiary)]">// Offline Android Persistence</div>
                        <div className="text-[var(--text-primary)]">class BalanceDatabase : RoomDatabase()</div>
                      </div>
                      <div className="text-[10px] text-[var(--text-tertiary)] border-t border-[var(--border-subtle)] pt-2">
                        0ms Local Query Latency
                      </div>
                    </div>
                  )}

                  {/* Minimal Hover Highlights */}
                  <div className="absolute inset-0 bg-black/85 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center p-5 text-white">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 mb-3">
                      Architecture Notes
                    </div>
                    <ul className="space-y-1.5">
                      {TECH_HIGHLIGHTS_MAP[proj.id]?.map((highlight, index) => (
                        <li key={index} className="flex items-start gap-2 text-xs text-neutral-200">
                          <span className="text-neutral-500">&mdash;</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-5 mt-6 border-t border-[var(--border-subtle)] flex justify-between items-center text-[11px] font-mono text-[var(--text-tertiary)]">
            <span>Production Ready</span>
            <span>
              {String(Math.max(1, PROJECTS_DATA.findIndex((p) => p.id === activeProject) + 1)).padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* Right: Clean Interactive Simulator Window */}
        <div className="lg:col-span-7 rounded-3xl apple-card overflow-hidden flex flex-col min-h-[520px]">
          {/* macOS-style Clean Window Chrome */}
          <div className="px-5 py-3.5 border-b border-[var(--border-subtle)] flex items-center justify-between bg-[var(--bg-inset)]">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-500/40" />
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-500/40" />
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-500/40" />
            </div>
            <span className="text-[11px] font-mono text-[var(--text-secondary)]">
              Interactive Sandbox &middot; {PROJECTS_DATA.find((p) => p.id === activeProject)?.title}
            </span>
          </div>

          <div className="flex-1 p-5 sm:p-7 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              {/* --- SVAIN AI SIMULATOR --- */}
              {activeProject === 'svain-ai' && (
                <motion.div
                  key="svain-sim"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col h-full justify-between space-y-4"
                >
                  <SvainAiPreview />
                </motion.div>
              )}

              {/* --- ZOYA AI SIMULATOR --- */}
              {activeProject === 'zoya-ai' && (
                <motion.div
                  key="zoya-sim"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col h-full justify-between space-y-5"
                >
                  <div className="space-y-2">
                    <span className="text-[11px] font-mono text-[var(--text-tertiary)] uppercase block">
                      Quick Prompts
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {ZOYA_PROMPTS.map((prompt, index) => (
                        <button
                          key={index}
                          id={`zoya-prompt-chip-${index}`}
                          onClick={() => handleZoyaQuerySubmit(prompt.q)}
                          disabled={isZoyaThinking}
                          className="apple-btn-secondary text-xs px-3.5 py-2 rounded-full text-left cursor-pointer disabled:opacity-50"
                        >
                          {prompt.q}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex-1 bg-[var(--bg-inset)] border border-[var(--border-subtle)] rounded-2xl p-5 flex flex-col justify-between min-h-[180px] relative">
                    <div className="space-y-4 max-h-[240px] overflow-y-auto no-scrollbar text-xs sm:text-sm">
                      {zoyaQuery && (
                        <div className="flex justify-end">
                          <span className="bg-[var(--pill-bg)] text-[var(--pill-text)] rounded-2xl rounded-tr-sm px-4 py-2.5 max-w-[85%]">
                            {zoyaQuery}
                          </span>
                        </div>
                      )}
                      <div className="flex justify-start">
                        <span className="bg-[var(--bg-primary)] text-[var(--text-primary)] border border-[var(--border-subtle)] rounded-2xl rounded-tl-sm px-4 py-2.5 max-w-[85%] leading-relaxed">
                          {isZoyaThinking ? 'Thinking...' : zoyaResponse}
                        </span>
                      </div>
                    </div>

                    {isZoyaSpeaking && !isZoyaThinking && (
                      <div className="pt-3 text-[11px] font-mono text-[var(--accent)]">
                        Voice synthesis active
                      </div>
                    )}
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const inputEl = e.currentTarget.elements.namedItem('zoyaInputText') as HTMLInputElement;
                      const val = inputEl?.value || '';
                      handleZoyaQuerySubmit(val);
                      if (val.trim()) {
                        inputEl.value = '';
                      }
                    }}
                    className="space-y-2"
                  >
                    <div className="flex items-center gap-2">
                      <input
                        name="zoyaInputText"
                        type="text"
                        placeholder="Ask Zoya anything..."
                        onChange={() => {
                          if (zoyaError) setZoyaError(null);
                        }}
                        disabled={isZoyaThinking}
                        className="flex-1 bg-[var(--bg-inset)] border border-[var(--border-subtle)] focus:border-[var(--border-strong)] rounded-full px-4 py-2.5 text-xs text-[var(--text-primary)] placeholder-[var(--text-tertiary)] focus:outline-none disabled:opacity-50"
                      />
                      <button
                        type="submit"
                        disabled={isZoyaThinking}
                        className="apple-btn-primary px-5 py-2.5 rounded-full text-xs font-semibold cursor-pointer disabled:opacity-50 shrink-0"
                      >
                        Send
                      </button>
                    </div>
                    {zoyaError && (
                      <p role="alert" className="text-[11px] text-rose-500 px-2">
                        {zoyaError}
                      </p>
                    )}
                  </form>
                </motion.div>
              )}

              {/* --- ERA BROWSER SIMULATOR --- */}
              {activeProject === 'era-browser' && (
                <motion.div
                  key="era-sim"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col h-full justify-between space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
                    <div className="flex items-center gap-1.5">
                      {[
                        { id: 'portfolio', label: 'im-abhinav.site' },
                        { id: 'svain', label: 'SVAIN AI' },
                        { id: 'docs', label: 'Memory Isolation' },
                      ].map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => handleBrowserTabChange(tab.id)}
                          className={`px-3 py-1.5 rounded-full text-[11px] font-medium cursor-pointer transition-colors ${
                            browserTab === tab.id
                              ? 'apple-btn-primary'
                              : 'bg-[var(--bg-inset)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleBrowserTabChange(browserTab === 'portfolio' ? 'svain' : 'portfolio')}
                      className="p-1.5 rounded-full bg-[var(--bg-inset)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                      aria-label="Reload tab"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isBrowserLoading ? 'animate-spin' : ''}`} />
                    </button>
                  </div>

                  <div className="flex-1 bg-[var(--bg-inset)] border border-[var(--border-subtle)] rounded-2xl p-5 flex flex-col justify-between min-h-[220px]">
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--accent)]">
                        {isBrowserLoading ? 'Isolating Tab Process...' : 'Active Sandbox Tab'}
                      </span>
                      <h3 className="text-base font-semibold text-[var(--text-primary)]">
                        {browserTab === 'portfolio'
                          ? 'I am Abhinav — Portfolio & AI Systems'
                          : browserTab === 'svain'
                          ? 'SVAIN AI — Local Windows Workspace'
                          : '45% Idle RAM Recovery Engine'}
                      </h3>
                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                        {browserTab === 'portfolio'
                          ? 'Hardware-accelerated rendering pipeline with isolated tab sandboxes and tracker-blocking scripts.'
                          : browserTab === 'svain'
                          ? 'Compact desktop inference workspace running Zoya Neural Core v3.5, SVAIN AI 2.14, and SVAIN AI 3.20.'
                          : 'Suspended background tabs freeze unused timers and reclaim memory automatically without losing scroll state.'}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between text-[11px] font-mono text-[var(--text-tertiary)]">
                      <span>RAM Saved: 45%</span>
                      <span>Privacy Guard: Active</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* --- BALANCE PLANNER SIMULATOR --- */}
              {activeProject === 'balance-planner' && (
                <motion.div
                  key="balance-sim"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col h-full justify-between space-y-4"
                >
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="rounded-2xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] p-3">
                      <div className="text-lg font-semibold text-[var(--text-primary)]">{completedCount}</div>
                      <div className="text-[10px] font-mono uppercase text-[var(--text-tertiary)]">Done</div>
                    </div>
                    <div className="rounded-2xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] p-3">
                      <div className="text-lg font-semibold text-[var(--text-primary)]">{overdueCount}</div>
                      <div className="text-[10px] font-mono uppercase text-[var(--text-tertiary)]">Overdue</div>
                    </div>
                    <div className="rounded-2xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] p-3">
                      <div className="text-lg font-semibold text-[var(--accent)]">{productivityScore}%</div>
                      <div className="text-[10px] font-mono uppercase text-[var(--text-tertiary)]">Score</div>
                    </div>
                  </div>

                  <div className="space-y-2 max-h-[210px] overflow-y-auto no-scrollbar">
                    {todos.map((todo) => (
                      <div
                        key={todo.id}
                        className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl bg-[var(--bg-inset)] border border-[var(--border-subtle)]"
                      >
                        <button
                          type="button"
                          onClick={() => handleToggleTodo(todo.id)}
                          className={`text-left text-xs flex-1 cursor-pointer ${
                            todo.completed ? 'line-through text-[var(--text-tertiary)]' : 'text-[var(--text-primary)]'
                          }`}
                        >
                          {todo.text}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteTodo(todo.id)}
                          aria-label={`Delete ${todo.text}`}
                          className="text-[var(--text-tertiary)] hover:text-rose-500 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <form onSubmit={handleAddTodo} className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={newTodoText}
                        onChange={(e) => setNewTodoText(e.target.value)}
                        placeholder="Add routine task..."
                        className="flex-1 bg-[var(--bg-inset)] border border-[var(--border-subtle)] rounded-full px-4 py-2 text-xs text-[var(--text-primary)] placeholder-[var(--text-tertiary)] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="apple-btn-primary px-4 py-2 rounded-full text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Add
                      </button>
                    </div>
                    {todoFeedback && (
                      <p className={`text-[11px] px-2 ${todoFeedback.type === 'error' ? 'text-rose-500' : 'text-emerald-500'}`}>
                        {todoFeedback.message}
                      </p>
                    )}
                  </form>
                </motion.div>
              )}

              {/* --- VIVE LINK SIMULATOR --- */}
              {activeProject === 'vive-link' && (
                <motion.div
                  key="vivelink-sim"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col h-full justify-between space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
                    <div className="text-xs font-mono text-[var(--text-secondary)]">
                      Room: <span className="text-[var(--text-primary)] font-semibold">{vibelinkRoomId}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setIsVibelinkMuted((v) => !v)}
                        className="p-2 rounded-full bg-[var(--bg-inset)] border border-[var(--border-subtle)] text-[var(--text-primary)] cursor-pointer"
                        aria-label="Toggle microphone"
                      >
                        {isVibelinkMuted ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsVibelinkCamera((v) => !v)}
                        className="p-2 rounded-full bg-[var(--bg-inset)] border border-[var(--border-subtle)] text-[var(--text-primary)] cursor-pointer"
                        aria-label="Toggle camera"
                      >
                        {isVibelinkCamera ? <Video className="w-3.5 h-3.5" /> : <VideoOff className="w-3.5 h-3.5" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsVibelinkScreenSharing((v) => !v)}
                        className={`p-2 rounded-full border cursor-pointer ${
                          isVibelinkScreenSharing
                            ? 'apple-btn-primary border-transparent'
                            : 'bg-[var(--bg-inset)] border-[var(--border-subtle)] text-[var(--text-primary)]'
                        }`}
                        aria-label="Toggle screen share"
                      >
                        <Monitor className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsVibelinkConnected((v) => !v)}
                        className="apple-btn-secondary px-3 py-1.5 rounded-full text-[11px] font-medium cursor-pointer"
                      >
                        {isVibelinkConnected ? 'Disconnect' : 'Connect Peer'}
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 flex-1 min-h-[220px]">
                    <div className="md:col-span-7 bg-[var(--bg-inset)] border border-[var(--border-subtle)] rounded-2xl p-4 flex flex-col justify-between">
                      <div className="flex-1 flex flex-col justify-center items-center text-center min-h-[140px]">
                        {isVibelinkConnected ? (
                          isVibelinkScreenSharing ? (
                            <div className="space-y-1.5">
                              <span className="text-xs font-semibold text-[var(--text-primary)] block">
                                HD Screen Share Live
                              </span>
                              <p className="text-[11px] text-[var(--text-secondary)]">
                                Streaming 1080p 60FPS peer feed
                              </p>
                            </div>
                          ) : isVibelinkCamera ? (
                            <div className="space-y-2.5">
                              <img
                                src="/images/Developer-image.jpeg"
                                alt="Abhinav Kumar Singh — Vive Link WebRTC Host Avatar"
                                width="56"
                                height="56"
                                loading="lazy"
                                className="w-14 h-14 rounded-full object-cover mx-auto border border-[var(--border-strong)]"
                              />
                              <span className="text-[11px] font-mono text-[var(--accent)] block">
                                WebRTC Peer Stream Active
                              </span>
                            </div>
                          ) : (
                            <span className="text-xs text-[var(--text-secondary)]">
                              Camera paused &middot; Audio active
                            </span>
                          )
                        ) : (
                          <span className="text-xs text-[var(--text-secondary)]">
                            Peer disconnected. Tap Connect Peer above.
                          </span>
                        )}
                      </div>

                      <div className="bg-[var(--bg-primary)] border border-[var(--border-subtle)] rounded-xl px-3 py-2 flex items-center justify-between text-[10px] font-mono text-[var(--text-secondary)]">
                        <span className="truncate mr-2">{vibelinkActiveVideoTrack}</span>
                        <span>
                          {Math.floor(vibelinkPlaybackSeconds / 60)}:{('0' + (vibelinkPlaybackSeconds % 60)).slice(-2)}
                        </span>
                      </div>
                    </div>

                    <div className="md:col-span-5 flex flex-col justify-between space-y-3">
                      <div className="flex items-center justify-between text-[10px] font-mono text-[var(--text-tertiary)] border-b border-[var(--border-subtle)] pb-1.5">
                        <span>PEERS ({isVibelinkConnected ? vibelinkActiveUsers.length : 1})</span>
                        <span>{isVibelinkConnected ? 'SYNCED' : 'OFFLINE'}</span>
                      </div>

                      <div className="flex-1 bg-[var(--bg-inset)] border border-[var(--border-subtle)] rounded-2xl p-3 space-y-2.5 overflow-y-auto max-h-[150px] no-scrollbar">
                        {isVibelinkConnected ? (
                          vibelinkMessages.map((msg, idx) => (
                            <div key={idx} className="space-y-0.5">
                              <div className="flex justify-between text-[10px] font-mono">
                                <span className="font-medium text-[var(--text-primary)]">{msg.user}</span>
                                <span className="text-[var(--text-tertiary)]">{msg.timestamp}</span>
                              </div>
                              <p className="text-[var(--text-secondary)] text-[11px]">
                                {msg.text}
                              </p>
                            </div>
                          ))
                        ) : (
                          <p className="text-[11px] text-[var(--text-tertiary)] text-center py-6">
                            Connect peer to inspect live messages.
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            if (!isVibelinkConnected) {
                              setVibelinkFeedback({ type: 'error', message: 'Join room before sending a message.' });
                              return;
                            }
                            if (!vibelinkNewMessage.trim()) {
                              setVibelinkFeedback({ type: 'error', message: 'Please type a message to send.' });
                              return;
                            }
                            setVibelinkMessages((prev) => [
                              ...prev,
                              {
                                user: 'Abhinav Kumar Singh',
                                text: vibelinkNewMessage.trim(),
                                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                              },
                            ]);
                            setVibelinkNewMessage('');
                            setVibelinkFeedback({ type: 'success', message: 'Message broadcast to room.' });
                            setTimeout(() => setVibelinkFeedback(null), 2000);
                          }}
                          className="flex items-center gap-1.5"
                        >
                          <input
                            type="text"
                            placeholder="Send room message..."
                            value={vibelinkNewMessage}
                            onChange={(e) => {
                              setVibelinkNewMessage(e.target.value);
                              if (vibelinkFeedback?.type === 'error') setVibelinkFeedback(null);
                            }}
                            disabled={!isVibelinkConnected}
                            className="flex-1 bg-[var(--bg-inset)] border border-[var(--border-subtle)] rounded-full px-3 py-1.5 text-xs text-[var(--text-primary)] placeholder-[var(--text-tertiary)] focus:outline-none disabled:opacity-50"
                          />
                          <button
                            type="submit"
                            className="apple-btn-primary px-3 py-1.5 rounded-full text-[11px] font-medium cursor-pointer shrink-0"
                          >
                            Send
                          </button>
                        </form>
                        {vibelinkFeedback && (
                          <p
                            role={vibelinkFeedback.type === 'error' ? 'alert' : 'status'}
                            className={`text-[11px] px-1 ${
                              vibelinkFeedback.type === 'error' ? 'text-rose-500' : 'text-emerald-500'
                            }`}
                          >
                            {vibelinkFeedback.message}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
