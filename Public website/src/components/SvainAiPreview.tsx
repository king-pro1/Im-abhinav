import { useState, useEffect } from 'react';
import { SVAIN_AI_PRODUCT, SVAIN_NEURAL_CORES } from '../data/svainAiData';
import { Cpu, FileCode2, Paperclip, Sun, Moon, ShieldCheck } from 'lucide-react';

const SAMPLE_PROMPTS = [
  {
    id: 'explain-local',
    label: 'Run locally without API keys',
    attachment: null,
    reply:
      'Inference runs locally inside your desktop runtime using your selected neural core. Conversations stay on your Windows PC with zero external API keys.',
    tps: '28.4 tok/s',
  },
  {
    id: 'review-code',
    label: 'Analyze attached config.ts',
    attachment: 'config.ts',
    reply:
      'Reviewed config.ts locally: strict TypeScript is enabled and route paths map cleanly without conflicts.',
    tps: '24.9 tok/s',
  },
  {
    id: 'compare-cores',
    label: 'Compare 1B vs 1.7B cores',
    attachment: 'notes.md',
    reply:
      'Zoya Neural Core v3.5 (1B, 769 MB) and SVAIN AI 2.14 (1B, 770 MB) focus on compact speed; SVAIN AI 3.20 (1.7B, 1.01 GB) adds depth for code and documents.',
    tps: '21.6 tok/s',
  },
];

export default function SvainAiPreview() {
  const [selectedCoreId, setSelectedCoreId] = useState(SVAIN_NEURAL_CORES[0].id);
  const [previewTheme, setPreviewTheme] = useState<'dark' | 'light'>('dark');
  const [activePromptIdx, setActivePromptIdx] = useState(0);
  const [streamedChars, setStreamedChars] = useState(SAMPLE_PROMPTS[0].reply.length);

  const selectedCore =
    SVAIN_NEURAL_CORES.find((c) => c.id === selectedCoreId) || SVAIN_NEURAL_CORES[0];
  const activePrompt = SAMPLE_PROMPTS[activePromptIdx];

  useEffect(() => {
    setStreamedChars(0);
    const fullText = activePrompt.reply;
    const timer = setInterval(() => {
      setStreamedChars((prev) => {
        if (prev >= fullText.length) {
          clearInterval(timer);
          return fullText.length;
        }
        return prev + 5;
      });
    }, 18);
    return () => clearInterval(timer);
  }, [activePromptIdx, selectedCoreId, activePrompt.reply]);

  const isDark = previewTheme === 'dark';

  return (
    <div className="rounded-3xl apple-card overflow-hidden">
      {/* Window Chrome */}
      <div className="px-5 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-inset)] flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center space-x-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-500/40" />
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-500/40" />
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-500/40" />
          </div>
          <img
            src={SVAIN_AI_PRODUCT.iconPath}
            alt="SVAIN AI Window Icon"
            width="16"
            height="16"
            className="w-4 h-4 rounded object-cover"
          />
          <span className="text-[11px] font-mono text-[var(--text-secondary)]">
            SVAIN AI &middot; Desktop Preview
          </span>
        </div>

        <button
          type="button"
          onClick={() => setPreviewTheme(isDark ? 'light' : 'dark')}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-[var(--text-primary)] cursor-pointer hover:border-[var(--border-strong)] transition-colors"
          aria-label={`Switch preview to ${isDark ? 'light' : 'dark'} theme`}
        >
          {isDark ? <Sun className="w-3 h-3" /> : <Moon className="w-3 h-3" />}
          <span>{isDark ? 'Dark' : 'Light'}</span>
        </button>
      </div>

      {/* Desktop Body */}
      <div
        className={`grid grid-cols-1 lg:grid-cols-12 transition-colors duration-300 ${
          isDark ? 'bg-[#08090d] text-[#f5f5f7]' : 'bg-[#f8f9fb] text-[#1d1d1f]'
        }`}
      >
        {/* Sidebar */}
        <div
          className={`lg:col-span-4 p-4 sm:p-5 border-b lg:border-b-0 lg:border-r space-y-3 ${
            isDark ? 'border-white/10 bg-white/[0.02]' : 'border-black/10 bg-black/[0.02]'
          }`}
        >
          <div className="text-[10px] font-mono uppercase tracking-wider opacity-60">
            Neural Cores
          </div>
          <div className="space-y-2">
            {SVAIN_NEURAL_CORES.map((core) => {
              const active = core.id === selectedCore.id;
              return (
                <button
                  key={core.id}
                  type="button"
                  onClick={() => setSelectedCoreId(core.id)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-2xl border transition-all cursor-pointer ${
                    active
                      ? isDark
                        ? 'bg-[#2997ff]/15 border-[#2997ff]/50'
                        : 'bg-[#0066cc]/10 border-[#0066cc]/40'
                      : isDark
                      ? 'border-white/10 hover:border-white/20'
                      : 'border-black/10 hover:border-black/20 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-medium">
                    <span className="flex items-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5 text-[#2997ff]" />
                      {core.name}
                    </span>
                    <span className="text-[10px] font-mono opacity-70">{core.approxSize}</span>
                  </div>
                  <div className="mt-0.5 text-[10px] opacity-65">
                    {core.role} &middot; {core.parameters}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Chat Area */}
        <div className="lg:col-span-8 p-5 flex flex-col justify-between min-h-[290px]">
          <div className="space-y-4">
            <div className="flex items-center justify-between text-[11px] font-mono opacity-75">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>{selectedCore.name}</span>
              </span>
              <span className="text-[#2997ff]">{activePrompt.tps}</span>
            </div>

            <div className="flex justify-end">
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs sm:text-sm space-y-1.5 ${
                  isDark ? 'bg-[#2997ff]/20 border border-[#2997ff]/30' : 'bg-[#0066cc] text-white'
                }`}
              >
                {activePrompt.attachment && (
                  <div className="inline-flex items-center gap-1 text-[10px] font-mono opacity-80">
                    <FileCode2 className="w-3 h-3" />
                    <span>{activePrompt.attachment}</span>
                  </div>
                )}
                <p>{activePrompt.label}</p>
              </div>
            </div>

            <div className="flex justify-start">
              <div
                className={`max-w-[90%] rounded-2xl px-4 py-3 border text-xs sm:text-sm leading-relaxed ${
                  isDark ? 'bg-white/[0.04] border-white/10' : 'bg-white border-black/10'
                }`}
              >
                {activePrompt.reply.slice(0, streamedChars)}
                {streamedChars < activePrompt.reply.length && (
                  <span className="inline-block w-1.5 h-3.5 ml-1 bg-[#2997ff] animate-pulse align-middle" />
                )}
              </div>
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-current/10 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {SAMPLE_PROMPTS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActivePromptIdx(idx)}
                  className={`px-3 py-1 rounded-full text-[11px] border transition-colors cursor-pointer ${
                    activePromptIdx === idx
                      ? 'border-[#2997ff] text-[#2997ff]'
                      : 'border-current/15 opacity-70 hover:opacity-100'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] opacity-60">
              <Paperclip className="w-3 h-3" />
              <span>File context</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
