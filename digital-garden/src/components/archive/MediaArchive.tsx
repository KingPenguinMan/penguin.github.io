'use client';

import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from 'recharts';
import {
  BookOpen,
  Cloud,
  Command,
  Disc3,
  Film,
  Gem,
  Layers,
  Radar,
  Star,
  Terminal,
  Wrench,
  Zap,
} from 'lucide-react';
import {
  MEDIA_ITEMS,
  MONTHLY_ARCHIVE_CHART,
  TOOL_ITEMS,
  ToolItem,
} from '@/data/garden-extended';
import { cn } from '@/lib/utils';

type TabKey = 'all' | 'books' | 'movies' | 'music' | 'tools';

const TABS: { key: TabKey; label: string }[] = [
  { key: 'all', label: 'ALL' },
  { key: 'books', label: 'BOOKS (书)' },
  { key: 'movies', label: 'MOVIES (影)' },
  { key: 'music', label: 'MUSIC (音)' },
  { key: 'tools', label: 'TOOLS (工具与收藏)' },
];

const TOOL_ACCENT: Record<ToolItem['accent'], string> = {
  cyan: 'border-cyber-cyan/35 bg-cyber-cyan/12 text-cyber-cyan',
  purple: 'border-cyber-purple/35 bg-cyber-purple/12 text-cyber-purple',
  emerald: 'border-cyber-emerald/35 bg-cyber-emerald/12 text-cyber-emerald',
  amber: 'border-cyber-amber/35 bg-cyber-amber/12 text-cyber-amber',
};

function ToolIcon({ iconKey }: { iconKey: ToolItem['iconKey'] }) {
  switch (iconKey) {
    case 'obsidian':
      return <Gem className="h-5 w-5" />;
    case 'anki':
      return <Zap className="h-5 w-5" />;
    case 'neovim':
      return <Terminal className="h-5 w-5" />;
    case 'raycast':
      return <Command className="h-5 w-5" />;
    case 'wireshark':
      return <Radar className="h-5 w-5" />;
    case 'cloudflare':
      return <Cloud className="h-5 w-5" />;
  }
}

function CategoryBadgeIcon({ category }: { category: 'books' | 'movies' | 'music' }) {
  if (category === 'books') return <BookOpen className="h-3.5 w-3.5" />;
  if (category === 'movies') return <Film className="h-3.5 w-3.5" />;
  return <Disc3 className="h-3.5 w-3.5" />;
}

export function MediaArchive() {
  const [activeTab, setActiveTab] = useState<TabKey>('all');

  const visibleMedia = useMemo(() => {
    if (activeTab === 'tools') return [];
    if (activeTab === 'all') return MEDIA_ITEMS;
    return MEDIA_ITEMS.filter((m) => m.category === activeTab);
  }, [activeTab]);

  const showTools = activeTab === 'all' || activeTab === 'tools';

  return (
    <div className="space-y-6">
      {/* Header & Category Tabs */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyber-amber">
            05 // MEDIA &amp; TOOLS CURATION
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-ink mt-0.5">书影音与收藏陈列馆</h1>
        </div>

        <div className="flex flex-wrap gap-1.5 rounded-xl border border-[var(--card-border)] bg-surface/60 p-1.5 backdrop-blur-md">
          {TABS.map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={cn(
                  'rounded-lg px-3 py-1.5 font-mono text-[11px] font-medium transition-all',
                  active
                    ? 'bg-cyber-cyan/16 text-cyber-cyan border border-cyber-cyan/40 shadow-cyber-glow'
                    : 'text-muted hover:text-ink border border-transparent'
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Books / Movies / Music Cards */}
      {visibleMedia.length > 0 && (
        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {visibleMedia.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: idx * 0.04 }}
              className="garden-card garden-card-hover rounded-2xl p-4 flex gap-4 group"
            >
              {/* Stylized Cyber Poster Cover */}
              <div
                className="relative w-24 sm:w-28 shrink-0 rounded-xl overflow-hidden border border-white/15 flex flex-col justify-between p-2.5 shadow-lg transition-transform duration-300 group-hover:scale-[1.03]"
                style={{
                  background: `linear-gradient(145deg, ${item.accentFrom} 0%, ${item.accentTo} 100%)`,
                }}
              >
                <div
                  className="absolute inset-0 opacity-25"
                  style={{
                    backgroundImage:
                      'linear-gradient(rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.22) 1px, transparent 1px)',
                    backgroundSize: '14px 14px',
                  }}
                />
                <div className="relative z-10 flex items-center justify-between text-white/90">
                  <CategoryBadgeIcon category={item.category} />
                  <span className="font-mono text-[9px] uppercase tracking-wider bg-black/30 px-1.5 py-0.5 rounded">
                    {item.category}
                  </span>
                </div>
                <div className="relative z-10 mt-6">
                  <div className="font-mono text-[10px] text-white/80 tracking-widest">
                    {item.code}
                  </div>
                  <div className="text-xs font-bold text-white leading-tight line-clamp-2 mt-0.5 drop-shadow">
                    {item.title}
                  </div>
                </div>
              </div>

              {/* Right Content */}
              <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="text-sm font-semibold text-ink group-hover:text-cyber-cyan transition-colors leading-snug">
                      {item.title}
                    </h2>
                  </div>

                  <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[10px] text-muted">
                    <span className="truncate">{item.creator}</span>
                    <span>•</span>
                    <span>{item.year}</span>
                  </div>

                  {/* Amber Star Rating */}
                  <div className="mt-2 flex items-center gap-0.5 text-cyber-amber">
                    {Array.from({ length: 5 }).map((_, sIdx) => (
                      <Star
                        key={sIdx}
                        className={cn(
                          'h-3.5 w-3.5',
                          sIdx < item.rating ? 'fill-current' : 'opacity-25'
                        )}
                      />
                    ))}
                    <span className="ml-1.5 font-mono text-[10px] text-muted">
                      {item.rating.toFixed(1)}
                    </span>
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-muted line-clamp-3">
                    {item.review}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1 pt-1">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[var(--card-border)] bg-surface/50 px-1.5 py-0.5 font-mono text-[10px] text-muted"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </section>
      )}

      {/* Tools & Workflow Section */}
      {showTools && (
        <section className="space-y-3.5">
          <div className="flex items-center gap-2">
            <Wrench className="h-4 w-4 text-cyber-cyan" />
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink">
              TOOLS &amp; DIGITAL STACK // 效率工具与武器库
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {TOOL_ITEMS.map((tool, idx) => (
              <motion.div
                key={tool.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: idx * 0.04 }}
                className="garden-card garden-card-hover rounded-2xl p-4 flex flex-col justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <div
                    className={cn(
                      'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border',
                      TOOL_ACCENT[tool.accent]
                    )}
                  >
                    <ToolIcon iconKey={tool.iconKey} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-ink">{tool.name}</h3>
                    <p className="font-mono text-[10px] text-cyber-cyan">{tool.tagline}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">{tool.insight}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 border-t border-[var(--card-border)] pt-2.5">
                  {tool.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[var(--card-border)] bg-surface/50 px-2 py-0.5 font-mono text-[10px] text-muted"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Bottom Stats Bar: MONTHLY ARCHIVE STATS with Recharts */}
      <section className="garden-card rounded-2xl p-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-cyber-emerald" />
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                MONTHLY ARCHIVE STATS
              </h2>
            </div>
            <div className="grid grid-cols-4 gap-2.5">
              {[
                { val: '18', label: 'BOOKS', color: 'text-cyber-cyan' },
                { val: '09', label: 'MOVIES', color: 'text-cyber-amber' },
                { val: '14', label: 'ALBUMS', color: 'text-cyber-purple' },
                { val: '12', label: 'TOOLS', color: 'text-cyber-emerald' },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-[var(--card-border)] bg-surface/45 p-3 text-center"
                >
                  <div className={cn('font-mono text-xl font-bold', s.color)}>{s.val}</div>
                  <div className="font-mono text-[9px] text-muted mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 h-32">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MONTHLY_ARCHIVE_CHART} barGap={4}>
                <XAxis
                  dataKey="month"
                  tick={{ fill: '#94A3B8', fontSize: 11, fontFamily: 'monospace' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(56, 189, 248, 0.08)' }}
                  contentStyle={{
                    backgroundColor: 'rgba(9, 13, 18, 0.92)',
                    border: '1px solid rgba(56, 189, 248, 0.35)',
                    borderRadius: '10px',
                    fontSize: '11px',
                    fontFamily: 'monospace',
                    color: '#E2E8F0',
                  }}
                />
                <Bar dataKey="books" name="书籍" fill="#38BDF8" radius={[4, 4, 0, 0]} />
                <Bar dataKey="movies" name="影视" fill="#F59E0B" radius={[4, 4, 0, 0]} />
                <Bar dataKey="tools" name="工具" fill="#10B981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>
    </div>
  );
}
