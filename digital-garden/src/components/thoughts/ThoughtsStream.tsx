'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  Hash,
  Quote,
  Send,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react';
import { INITIAL_THOUGHTS_STREAM, RichThought } from '@/data/garden-extended';
import { cn } from '@/lib/utils';

const MOODS: { name: RichThought['mood']; color: string }[] = [
  { name: '灵感', color: 'border-cyber-cyan/40 bg-cyber-cyan/12 text-cyber-cyan' },
  { name: '碎念', color: 'border-cyber-purple/40 bg-cyber-purple/12 text-cyber-purple' },
  { name: '探索', color: 'border-cyber-emerald/40 bg-cyber-emerald/12 text-cyber-emerald' },
  { name: '摘录', color: 'border-cyber-amber/40 bg-cyber-amber/12 text-cyber-amber' },
  { name: '技术', color: 'border-cyber-sky/40 bg-cyber-sky/12 text-cyber-sky' },
];

const STORAGE_KEY = 'digital-garden:thoughts:v1';

// December 2026 calendar matrix (Dec 1, 2026 is Tuesday -> 2 leading blanks for Sun-Sat)
const DEC_2026_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const DEC_2026_OFFSET = 2; // Sun=0, Mon=1, Tue=2

export function ThoughtsStream() {
  const [thoughts, setThoughts] = useState<RichThought[]>(INITIAL_THOUGHTS_STREAM);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedMood, setSelectedMood] = useState<RichThought['mood'] | null>(null);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Quick Capture form state
  const [draft, setDraft] = useState('');
  const [draftMood, setDraftMood] = useState<RichThought['mood']>('灵感');
  const [draftTags, setDraftTags] = useState('日常复盘');

  // Hydrate locally added thoughts
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as RichThought[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setThoughts(parsed);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const datesWithPosts = useMemo(() => {
    const set = new Set<string>();
    thoughts.forEach((t) => set.add(t.date));
    return set;
  }, [thoughts]);

  const filtered = useMemo(() => {
    return thoughts.filter((t) => {
      if (selectedDate && t.date !== selectedDate) return false;
      if (selectedMood && t.mood !== selectedMood) return false;
      if (selectedTag && !t.tags.includes(selectedTag)) return false;
      return true;
    });
  }, [thoughts, selectedDate, selectedMood, selectedTag]);

  const trendingTags = useMemo(() => {
    const map = new Map<string, number>();
    thoughts.forEach((t) => {
      t.tags.forEach((tag) => map.set(tag, (map.get(tag) || 0) + 1));
    });
    return Array.from(map.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8);
  }, [thoughts]);

  const dailyWords = useMemo(() => {
    const today = '2026-12-11';
    const base = 360;
    const todayAdded = thoughts
      .filter((t) => t.date === today)
      .reduce((acc, t) => acc + t.wordCount, 0);
    return base + todayAdded;
  }, [thoughts]);

  const weeklyWords = useMemo(() => {
    return thoughts.reduce((acc, t) => acc + t.wordCount, 0) + 1620;
  }, [thoughts]);

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;

    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const parsedTags = draftTags
      .split(/[\s,，#]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    const newThought: RichThought = {
      id: `th-local-${Date.now()}`,
      date: '2026-12-11',
      time: `${hh}:${mm}`,
      mood: draftMood,
      content: text,
      tags: parsedTags.length > 0 ? parsedTags.slice(0, 4) : ['闪念'],
      wordCount: text.replace(/\s+/g, '').length,
    };

    const updated = [newThought, ...thoughts];
    setThoughts(updated);
    setDraft('');
    setSelectedDate(null);
    setSelectedMood(null);
    setSelectedTag(null);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage errors
    }
  };

  const clearFilters = () => {
    setSelectedDate(null);
    setSelectedMood(null);
    setSelectedTag(null);
  };

  const moodBadgeClass = (mood: RichThought['mood']) =>
    MOODS.find((m) => m.name === mood)?.color || 'border-[var(--card-border)] text-muted';

  const LeftPanel = (
    <div className="space-y-4">
      {/* Minimalist Calendar */}
      <div className="garden-card rounded-2xl p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-cyber-cyan" />
            <span className="font-mono text-xs font-semibold tracking-wider text-ink">2026.12</span>
          </div>
          {selectedDate && (
            <button
              type="button"
              onClick={() => setSelectedDate(null)}
              className="font-mono text-[10px] text-cyber-cyan hover:underline"
            >
              重置日期
            </button>
          )}
        </div>

        <div className="grid grid-cols-7 gap-1 text-center font-mono text-[10px] text-muted mb-1.5">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
            <span key={i} className="py-1">
              {d}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1 text-center font-mono text-[11px]">
          {Array.from({ length: DEC_2026_OFFSET }).map((_, i) => (
            <span key={`blank-${i}`} />
          ))}
          {DEC_2026_DAYS.map((day) => {
            const iso = `2026-12-${String(day).padStart(2, '0')}`;
            const hasEntry = datesWithPosts.has(iso);
            const active = selectedDate === iso;
            return (
              <button
                key={iso}
                type="button"
                onClick={() => setSelectedDate((prev) => (prev === iso ? null : iso))}
                className={cn(
                  'relative flex flex-col items-center justify-center rounded-lg h-8 transition-all',
                  active
                    ? 'bg-cyber-cyan/20 text-cyber-cyan border border-cyber-cyan font-semibold shadow-cyber-glow'
                    : hasEntry
                    ? 'text-ink hover:bg-surface/70 border border-transparent'
                    : 'text-muted/50 hover:bg-surface/40 border border-transparent'
                )}
              >
                <span>{day}</span>
                {hasEntry && (
                  <span className="absolute bottom-1 h-1 w-1 rounded-full bg-cyber-emerald shadow-[0_0_6px_var(--accent-emerald)]" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mood Filter */}
      <div className="garden-card rounded-2xl p-4">
        <div className="flex items-center justify-between mb-3">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink">
            MOOD // 情绪与类型
          </span>
          {selectedMood && (
            <button
              type="button"
              onClick={() => setSelectedMood(null)}
              className="font-mono text-[10px] text-cyber-cyan hover:underline"
            >
              全部
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {MOODS.map((m) => {
            const active = selectedMood === m.name;
            return (
              <button
                key={m.name}
                type="button"
                onClick={() => setSelectedMood((prev) => (prev === m.name ? null : m.name))}
                className={cn(
                  'rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all',
                  active
                    ? `${m.color} ring-1 ring-current`
                    : 'border-[var(--card-border)] bg-surface/45 text-muted hover:text-ink hover:border-cyber-cyan/40'
                )}
              >
                {m.name}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-5">
      {/* Page Title */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyber-purple">
            03 // MEMOS &amp; THOUGHTS STREAM
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-ink mt-0.5">随想与碎片 · 时间流</h1>
        </div>
        <button
          type="button"
          onClick={() => setMobileFilterOpen((v) => !v)}
          className="lg:hidden inline-flex items-center gap-1.5 rounded-xl border border-[var(--card-border)] bg-surface/70 px-3 py-2 font-mono text-xs text-ink"
        >
          <SlidersHorizontal className="h-3.5 w-3.5 text-cyber-purple" />
          {mobileFilterOpen ? '收起日历筛选' : '日历与情绪筛选'}
        </button>
      </div>

      {mobileFilterOpen && <div className="lg:hidden">{LeftPanel}</div>}

      {/* Active Filter Chips */}
      {(selectedDate || selectedMood || selectedTag) && (
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <span className="text-muted">筛选条件：</span>
          {selectedDate && (
            <button
              type="button"
              onClick={() => setSelectedDate(null)}
              className="inline-flex items-center gap-1 rounded-full border border-cyber-cyan/40 bg-cyber-cyan/10 px-2.5 py-0.5 text-cyber-cyan"
            >
              {selectedDate} <X className="h-3 w-3" />
            </button>
          )}
          {selectedMood && (
            <button
              type="button"
              onClick={() => setSelectedMood(null)}
              className="inline-flex items-center gap-1 rounded-full border border-cyber-purple/40 bg-cyber-purple/10 px-2.5 py-0.5 text-cyber-purple"
            >
              {selectedMood} <X className="h-3 w-3" />
            </button>
          )}
          {selectedTag && (
            <button
              type="button"
              onClick={() => setSelectedTag(null)}
              className="inline-flex items-center gap-1 rounded-full border border-cyber-emerald/40 bg-cyber-emerald/10 px-2.5 py-0.5 text-cyber-emerald"
            >
              #{selectedTag} <X className="h-3 w-3" />
            </button>
          )}
          <button
            type="button"
            onClick={clearFilters}
            className="text-muted hover:text-ink underline ml-1"
          >
            清空
          </button>
        </div>
      )}

      {/* 3-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Calendar + Mood Filter */}
        <aside className="hidden lg:block lg:col-span-3 sticky top-20">{LeftPanel}</aside>

        {/* Center: Timeline Stream */}
        <section className="lg:col-span-6">
          <div className="relative space-y-4 before:absolute before:left-[11px] before:top-3 before:bottom-3 before:w-[1.5px] before:bg-gradient-to-b before:from-cyber-cyan/70 before:via-cyber-purple/45 before:to-transparent">
            <AnimatePresence initial={false}>
              {filtered.length === 0 ? (
                <div className="pl-8">
                  <div className="garden-card rounded-2xl p-8 text-center">
                    <p className="font-mono text-xs text-muted">当前筛选条件下暂无碎片记录</p>
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="mt-2 font-mono text-xs text-cyber-cyan hover:underline"
                    >
                      显示全部随想
                    </button>
                  </div>
                </div>
              ) : (
                filtered.map((item) => (
                  <motion.article
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25 }}
                    className="relative pl-8"
                  >
                    {/* Glowing Timeline Node */}
                    <span className="absolute left-[6px] top-5 h-3 w-3 rounded-full bg-cyber-cyan shadow-[0_0_12px_var(--accent-cyan-glow)] ring-4 ring-[var(--bg-base)]" />

                    <div className="garden-card garden-card-hover rounded-2xl p-4 sm:p-5 space-y-3">
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                        <span className="text-muted">
                          {item.date} · {item.time}
                        </span>
                        <span
                          className={cn(
                            'rounded-md border px-2 py-0.5 text-[10px] font-medium',
                            moodBadgeClass(item.mood)
                          )}
                        >
                          {item.mood}
                        </span>
                      </div>

                      <p className="text-sm leading-relaxed text-ink whitespace-pre-wrap">
                        {item.content}
                      </p>

                      {/* Optional Quote Block */}
                      {item.quote && (
                        <blockquote className="rounded-xl border-l-2 border-cyber-purple bg-cyber-purple/8 px-4 py-3 space-y-1">
                          <div className="flex items-start gap-2">
                            <Quote className="h-3.5 w-3.5 text-cyber-purple shrink-0 mt-0.5" />
                            <p className="text-xs italic leading-relaxed text-ink/90">
                              {item.quote.text}
                            </p>
                          </div>
                          <footer className="pl-5 font-mono text-[10px] text-muted">
                            — {item.quote.author}
                          </footer>
                        </blockquote>
                      )}

                      {/* Optional Embedded Concept Mind-map Preview */}
                      {item.hasMindmap && (
                        <div className="rounded-xl border border-[var(--card-border)] bg-[rgba(6,12,22,0.55)] dark:bg-[rgba(5,10,18,0.75)] p-3">
                          <div className="flex items-center justify-between mb-2 font-mono text-[10px] text-slate-400">
                            <span>ATTACHED DIAGRAM // COGNITIVE LOOP</span>
                            <span className="text-[#00F0FF]">SVG VECTOR</span>
                          </div>
                          <svg viewBox="0 0 460 110" className="w-full h-24">
                            <defs>
                              <marker id="arrowCyan" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                                <path d="M0,0 L6,3 L0,6 Z" fill="#00F0FF" />
                              </marker>
                            </defs>
                            <g stroke="#38BDF8" strokeWidth="1.2" fill="none">
                              <line x1="108" y1="55" x2="174" y2="55" markerEnd="url(#arrowCyan)" />
                              <line x1="286" y1="55" x2="350" y2="55" markerEnd="url(#arrowCyan)" />
                              <path d="M402 80 Q230 116 58 80" stroke="#A855F7" strokeDasharray="4 4" markerEnd="url(#arrowCyan)" />
                            </g>
                            {[
                              { x: 12, label: '碎片捕获', sub: 'Capture', color: '#00F0FF' },
                              { x: 180, label: '碰撞双链', sub: 'Synthesize', color: '#A855F7' },
                              { x: 356, label: '常青涌现', sub: 'Evergreen', color: '#10B981' },
                            ].map((box) => (
                              <g key={box.label} transform={`translate(${box.x}, 28)`}>
                                <rect width="96" height="52" rx="10" fill="rgba(15,22,32,0.9)" stroke={box.color} strokeOpacity="0.65" />
                                <text x="48" y="24" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontWeight="600">
                                  {box.label}
                                </text>
                                <text x="48" y="40" textAnchor="middle" fill={box.color} fontSize="9" fontFamily="monospace">
                                  {box.sub}
                                </text>
                              </g>
                            ))}
                          </svg>
                        </div>
                      )}

                      {/* Tags Footer */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <div className="flex flex-wrap gap-1.5">
                          {item.tags.map((t) => (
                            <button
                              key={t}
                              type="button"
                              onClick={() => setSelectedTag((prev) => (prev === t ? null : t))}
                              className="rounded-md border border-[var(--card-border)] bg-surface/50 px-2 py-0.5 font-mono text-[10px] text-muted hover:border-cyber-cyan/50 hover:text-cyber-cyan transition-colors"
                            >
                              #{t}
                            </button>
                          ))}
                        </div>
                        <span className="font-mono text-[10px] text-muted">{item.wordCount} 字</span>
                      </div>
                    </div>
                  </motion.article>
                ))
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* Right: Quick Capture + Stats + Trending Tags */}
        <aside className="lg:col-span-3 space-y-4 sticky top-20">
          {/* Quick Capture */}
          <form onSubmit={handlePublish} className="garden-card rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-cyber-cyan" />
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
                  QUICK CAPTURE
                </h2>
              </div>
              <span className="text-[11px] text-muted">闪念速记</span>
            </div>

            <textarea
              rows={4}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="捕捉此刻的灵感、摘录或技术思考..."
              className="w-full resize-none rounded-xl border border-[var(--card-border)] bg-surface/55 p-3 text-xs leading-relaxed text-ink placeholder:text-muted/65 focus:border-cyber-cyan focus:outline-none"
            />

            {/* Mood Selector */}
            <div className="flex flex-wrap gap-1">
              {MOODS.map((m) => (
                <button
                  key={m.name}
                  type="button"
                  onClick={() => setDraftMood(m.name)}
                  className={cn(
                    'rounded-md border px-2 py-0.5 text-[10px] transition-all',
                    draftMood === m.name
                      ? m.color
                      : 'border-[var(--card-border)] text-muted hover:text-ink'
                  )}
                >
                  {m.name}
                </button>
              ))}
            </div>

            {/* Tags + Send Button */}
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={draftTags}
                onChange={(e) => setDraftTags(e.target.value)}
                placeholder="#标签 (空格分隔)"
                className="flex-1 min-w-0 rounded-lg border border-[var(--card-border)] bg-surface/55 px-2.5 py-1.5 font-mono text-[11px] text-ink placeholder:text-muted/60 focus:border-cyber-cyan focus:outline-none"
              />
              <button
                type="submit"
                disabled={!draft.trim()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-cyber-cyan bg-cyber-cyan/18 px-3 py-1.5 font-mono text-xs font-semibold text-cyber-cyan shadow-cyber-glow hover:bg-cyber-cyan/28 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              >
                <Send className="h-3.5 w-3.5" />
                SEND
              </button>
            </div>
          </form>

          {/* Daily / Weekly Word Stats */}
          <div className="garden-card rounded-2xl p-4 space-y-3.5">
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink">
              <TrendingUp className="h-3.5 w-3.5 text-cyber-emerald" />
              <span>WRITING METRICS</span>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-muted">Daily Words</span>
                <span className="text-cyber-cyan">{dailyWords} / 600</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-surface/80 overflow-hidden border border-[var(--card-border)]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyber-cyan to-cyber-emerald transition-all duration-300"
                  style={{ width: `${Math.min(100, (dailyWords / 600) * 100)}%` }}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-muted">Weekly Words</span>
                <span className="text-cyber-purple">{weeklyWords} / 3000</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-surface/80 overflow-hidden border border-[var(--card-border)]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyber-purple to-cyber-cyan transition-all duration-300"
                  style={{ width: `${Math.min(100, (weeklyWords / 3000) * 100)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Trending Tags */}
          <div className="garden-card rounded-2xl p-4 space-y-3">
            <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink">
              <Hash className="h-3.5 w-3.5 text-cyber-purple" />
              <span>TRENDING TAGS</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {trendingTags.map(([tag, count]) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag((prev) => (prev === tag ? null : tag))}
                  className={cn(
                    'inline-flex items-center gap-1 rounded-lg border px-2 py-1 font-mono text-[10px] transition-all',
                    selectedTag === tag
                      ? 'border-cyber-purple bg-cyber-purple/15 text-cyber-purple'
                      : 'border-[var(--card-border)] bg-surface/45 text-muted hover:border-cyber-cyan/45 hover:text-ink'
                  )}
                >
                  <span>#{tag}</span>
                  <span className="opacity-60">{count}</span>
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
