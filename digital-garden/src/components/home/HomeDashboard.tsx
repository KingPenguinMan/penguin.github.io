'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Clock,
  Cpu,
  GitBranch,
  Hash,
  Link2,
  Lock,
  RefreshCw,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { CASUAL_THOUGHTS } from '@/data/mock-garden';
import type { RealHeatmapDay, RealPostSummary } from '@/lib/posts';
import { useAppearance } from '@/components/providers/AppearanceProvider';
import { GrowthHeatmap } from '@/components/home/GrowthHeatmap';
import { cn } from '@/lib/utils';

interface HomeDashboardProps {
  posts: RealPostSummary[];
  tags: { name: string; count: number }[];
  heatmap: RealHeatmapDay[];
  stats: {
    notesCount: number;
    totalWords: number;
    totalBacklinks: number;
    categoriesCount: number;
    tagsCount: number;
    activeDays: number;
  };
}

const ACCENT_MAP = {
  cyan: 'text-cyber-cyan border-cyber-cyan/25 bg-cyber-cyan/8',
  purple: 'text-cyber-purple border-cyber-purple/25 bg-cyber-purple/8',
  amber: 'text-cyber-amber border-cyber-amber/25 bg-cyber-amber/8',
  emerald: 'text-cyber-emerald border-cyber-emerald/25 bg-cyber-emerald/8',
};

const STATUS_DOT = {
  evergreen: { label: '深度长文', color: 'bg-cyber-emerald text-cyber-emerald' },
  budding: { label: '生长中', color: 'bg-cyber-cyan text-cyber-cyan' },
  seedling: { label: '笔记', color: 'bg-cyber-amber text-cyber-amber' },
};

export function HomeDashboard({ posts, tags, heatmap, stats }: HomeDashboardProps) {
  const { setCommandOpen } = useAppearance();
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const telemetryCards = [
    {
      key: 'notes',
      label: 'Notes',
      zh: '真实文章',
      value: String(stats.notesCount),
      delta: `${stats.categoriesCount} 分类`,
      accent: 'cyan' as const,
    },
    {
      key: 'words',
      label: 'Words',
      zh: '累计字数',
      value: stats.totalWords > 1000 ? `${(stats.totalWords / 1000).toFixed(1)}k` : String(stats.totalWords),
      delta: `${stats.totalBacklinks} 关联`,
      accent: 'purple' as const,
    },
    {
      key: 'tags',
      label: 'Tags',
      zh: '知识标签',
      value: String(stats.tagsCount),
      delta: `${CASUAL_THOUGHTS.length} 闪念`,
      accent: 'amber' as const,
    },
    {
      key: 'activeDays',
      label: 'Uptime',
      zh: '持续运行',
      value: String(stats.activeDays),
      delta: 'DAYS',
      accent: 'emerald' as const,
    },
  ];

  const filteredNotes = useMemo(() => {
    const list = selectedTag
      ? posts.filter((n) => n.tags.includes(selectedTag) || n.category === selectedTag)
      : posts;
    return list.slice(0, 4);
  }, [posts, selectedTag]);

  const recentSyncs = useMemo(() => posts.slice(0, 4), [posts]);

  const toggleTag = (tagName: string) => {
    setSelectedTag((prev) => (prev === tagName ? null : tagName));
  };

  return (
    <div className="space-y-6">
      {/* ==================== TOP GLOBAL SEARCH ENTRY ==================== */}
      <motion.section
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="mx-auto max-w-3xl pt-1"
      >
        <div className="relative rounded-2xl p-[1px] bg-gradient-to-r from-cyber-cyan/55 via-cyber-purple/45 to-cyber-emerald/45 shadow-cyber-glow">
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            className="garden-search-ring flex w-full items-center justify-between gap-3 rounded-[15px] px-4 sm:px-5 py-3.5 text-left group"
          >
            <div className="flex items-center gap-3 min-w-0">
              <Search className="h-4 w-4 text-cyber-cyan shrink-0 group-hover:scale-110 transition-transform" />
              <span className="truncate text-sm text-muted group-hover:text-ink transition-colors">
                <span className="font-mono text-cyber-cyan mr-2">[Cmd + K]</span>
                探索 PenguinMan 数字花园、技术教程与网络安全笔记...
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-1.5 shrink-0 font-mono text-[10px] text-muted">
              <kbd className="rounded-md border border-[var(--card-border)] bg-surface/70 px-2 py-0.5">
                ⌘ / Ctrl
              </kbd>
              <span>+</span>
              <kbd className="rounded-md border border-[var(--card-border)] bg-surface/70 px-2 py-0.5">
                K
              </kbd>
            </div>
          </button>
        </div>

        {selectedTag && (
          <div className="mt-3 flex items-center justify-center gap-2 font-mono text-xs">
            <span className="text-muted">当前主题筛选：</span>
            <button
              type="button"
              onClick={() => setSelectedTag(null)}
              className="inline-flex items-center gap-1.5 rounded-full border border-cyber-cyan/45 bg-cyber-cyan/12 px-3 py-0.5 text-cyber-cyan hover:bg-cyber-cyan/20 transition-colors"
            >
              <span>#{selectedTag}</span>
              <X className="h-3 w-3" />
            </button>
          </div>
        )}
      </motion.section>

      {/* ==================== MAIN 3-COLUMN BENTO GRID ==================== */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* LEFT COLUMN: GARDEN TELEMETRY + REAL TAG CLOUD */}
        <motion.aside
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.05 }}
          className="lg:col-span-3 flex flex-col gap-5"
        >
          <div className="garden-card garden-card-hover rounded-2xl p-5 flex-1 flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-cyber-cyan" />
                  <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                    GARDEN TELEMETRY
                  </h2>
                </div>
                <span className="font-mono text-[10px] text-cyber-emerald">LIVE</span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {telemetryCards.map((stat) => (
                  <div
                    key={stat.key}
                    className="rounded-xl border border-[var(--card-border)] bg-surface/45 p-3 hover:border-cyber-cyan/35 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                        {stat.label}
                      </span>
                      <span
                        className={cn(
                          'h-1.5 w-1.5 rounded-full',
                          stat.accent === 'cyan' && 'bg-cyber-cyan',
                          stat.accent === 'purple' && 'bg-cyber-purple',
                          stat.accent === 'amber' && 'bg-cyber-amber',
                          stat.accent === 'emerald' && 'bg-cyber-emerald'
                        )}
                      />
                    </div>
                    <div className="font-mono text-xl font-bold tracking-tight text-ink">
                      {stat.value}
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center justify-between gap-1 text-[10px]">
                      <span className="text-muted whitespace-nowrap">{stat.zh}</span>
                      <span
                        className={cn(
                          'font-mono px-1.5 py-0.5 rounded border text-[9px] whitespace-nowrap',
                          ACCENT_MAP[stat.accent]
                        )}
                      >
                        {stat.delta}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Real Tags Cloud */}
            <div className="border-t border-[var(--card-border)] pt-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1.5">
                  <Hash className="h-3.5 w-3.5 text-cyber-cyan" />
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink">
                    TAGS // 主题索引
                  </span>
                </div>
                {selectedTag && (
                  <button
                    type="button"
                    onClick={() => setSelectedTag(null)}
                    className="font-mono text-[10px] text-cyber-cyan hover:underline"
                  >
                    重置
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {tags.slice(0, 12).map((tag) => {
                  const active = selectedTag === tag.name;
                  return (
                    <button
                      key={tag.name}
                      type="button"
                      onClick={() => toggleTag(tag.name)}
                      className={cn(
                        'inline-flex items-center gap-1 rounded-lg border px-2 py-1 font-mono text-[10px] transition-all',
                        active
                          ? 'border-cyber-cyan bg-cyber-cyan/15 text-cyber-cyan shadow-cyber-glow'
                          : 'border-[var(--card-border)] bg-surface/40 text-muted hover:border-cyber-cyan/45 hover:text-ink'
                      )}
                    >
                      <span>#{tag.name}</span>
                      <span className="text-[9px] opacity-65">{tag.count}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.aside>

        {/* CENTER COLUMN: REAL LATEST NOTES (2x2 GRID) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.1 }}
          className="lg:col-span-6 flex flex-col"
        >
          <div className="garden-card rounded-2xl p-5 flex-1 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <GitBranch className="h-4 w-4 text-cyber-cyan" />
                <h2 className="text-sm font-semibold text-ink">最近生长笔记</h2>
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  / LATEST NOTES
                </span>
              </div>
              <Link
                href="/notes"
                className="inline-flex items-center gap-1 font-mono text-[11px] text-cyber-cyan hover:underline"
              >
                <span>全部 {posts.length} 篇</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {filteredNotes.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--card-border)] py-12 text-center">
                <p className="font-mono text-xs text-muted">该标签下暂无近期笔记</p>
                <button
                  type="button"
                  onClick={() => setSelectedTag(null)}
                  className="mt-2 font-mono text-xs text-cyber-cyan hover:underline"
                >
                  查看全部笔记
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 flex-1">
                {filteredNotes.map((note) => {
                  const status = STATUS_DOT[note.status];
                  return (
                    <Link
                      key={note.slug}
                      href={`/notes/${note.slug}`}
                      className="group relative flex flex-col justify-between rounded-xl border border-[var(--card-border)] bg-surface/50 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyber-cyan/50 hover:shadow-cyber-glow"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2.5 font-mono text-[10px] text-muted">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3 opacity-70" />
                            {note.dateTime}
                          </span>
                          {note.isEncrypted ? (
                            <span className="inline-flex items-center gap-1 text-cyber-amber">
                              <Lock className="h-3 w-3" />
                              加密
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5">
                              <span className={cn('h-1.5 w-1.5 rounded-full', status.color.split(' ')[0])} />
                              <span className={status.color.split(' ')[1]}>{status.label}</span>
                            </span>
                          )}
                        </div>

                        <h3 className="text-[15px] font-semibold leading-snug text-ink group-hover:text-cyber-cyan transition-colors line-clamp-2 mb-2">
                          <span className="font-mono text-xs text-cyber-cyan mr-1.5">
                            {note.prefix}
                          </span>
                          {note.title}
                        </h3>

                        <p className="text-xs leading-relaxed text-muted line-clamp-2 mb-4">
                          {note.excerpt}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-2 border-t border-[var(--card-border)] pt-2.5">
                        <div className="flex flex-wrap gap-1 min-w-0">
                          {[...note.tags]
                            .sort((a, b) => (a === selectedTag ? -1 : b === selectedTag ? 1 : 0))
                            .slice(0, 2)
                            .map((t) => (
                              <span
                                key={t}
                                className={cn(
                                  'rounded-md border px-1.5 py-0.5 font-mono text-[10px] truncate',
                                  t === selectedTag
                                    ? 'bg-cyber-cyan/20 border-cyber-cyan/50 text-cyber-cyan'
                                    : 'bg-cyber-cyan/10 border-cyber-cyan/20 text-cyber-sky'
                                )}
                              >
                                #{t}
                              </span>
                            ))}
                        </div>
                        <span className="shrink-0 inline-flex items-center gap-1 font-mono text-[10px] text-cyber-purple">
                          <Link2 className="h-3 w-3" />
                          {note.backlinksCount} links
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </motion.div>

        {/* RIGHT COLUMN: CASUAL THOUGHTS STREAM */}
        <motion.aside
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.15 }}
          className="lg:col-span-3 flex flex-col"
        >
          <div className="garden-card garden-card-hover rounded-2xl p-5 flex-1 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-cyber-purple" />
                <h2 className="text-sm font-semibold text-ink">灵感碎片</h2>
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted hidden 2xl:inline">
                  / CASUAL THOUGHTS
                </span>
              </div>
              <Link
                href="/thoughts"
                className="font-mono text-[11px] text-cyber-purple hover:underline"
              >
                全部 →
              </Link>
            </div>

            <div className="relative space-y-3.5 flex-1 before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-[1px] before:bg-gradient-to-b before:from-cyber-purple/60 before:via-cyber-cyan/30 before:to-transparent">
              {CASUAL_THOUGHTS.slice(0, 4).map((thought) => (
                <div key={thought.id} className="relative pl-5 group">
                  <span className="absolute left-[4px] top-1.5 h-[7px] w-[7px] rounded-full bg-cyber-purple shadow-[0_0_8px_var(--accent-purple-glow)] ring-2 ring-[var(--bg-base)]" />
                  <div className="rounded-xl border border-[var(--card-border)] bg-surface/45 p-3 transition-colors group-hover:border-cyber-purple/45">
                    <div className="flex items-center justify-between gap-2 mb-1.5 font-mono text-[10px]">
                      <span className="text-muted">{thought.timestamp}</span>
                      <span className="rounded px-1.5 py-0.5 border border-cyber-purple/25 bg-cyber-purple/10 text-cyber-purple">
                        {thought.mood}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-ink/90 line-clamp-3">
                      {thought.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.aside>
      </section>

      {/* ==================== BOTTOM DUAL MODULES ==================== */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.2 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
      >
        <div className="lg:col-span-7">
          <GrowthHeatmap data={heatmap} />
        </div>

        <div className="lg:col-span-5">
          <div className="garden-card garden-card-hover rounded-2xl p-5 h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <RefreshCw className="h-4 w-4 text-cyber-cyan" />
                  <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                    RECENT SYNC
                  </h2>
                  <span className="text-xs text-muted">// 最近更新</span>
                </div>
                <span className="font-mono text-[10px] text-muted">SOURCE/_POSTS</span>
              </div>

              <div className="space-y-2.5">
                {recentSyncs.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/notes/${post.slug}`}
                    className="group flex items-start justify-between gap-3 rounded-xl border border-[var(--card-border)] bg-surface/40 px-3.5 py-2.5 transition-all hover:border-cyber-cyan/45 hover:bg-surface/70"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="rounded border px-1.5 py-0.5 font-mono text-[9px] font-semibold tracking-wider text-cyber-cyan border-cyber-cyan/30 bg-cyber-cyan/10">
                          {post.category}
                        </span>
                        <span className="truncate text-xs font-medium text-ink group-hover:text-cyber-cyan transition-colors">
                          {post.title}
                        </span>
                      </div>
                      <p className="truncate font-mono text-[10px] text-muted">
                        {post.isEncrypted ? 'AES-256-GCM 加密文章' : `${post.wordCount} 字 · ${post.readTime} · ${post.tags.slice(0, 3).map((t) => `#${t}`).join(' ')}`}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-[10px] text-muted pt-0.5">
                      {post.date}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[var(--card-border)] pt-3 font-mono text-[10px] text-muted">
              <span>VAULT STATUS: <strong className="text-cyber-emerald">SYNCED ({posts.length} POSTS)</strong></span>
              <Link href="/notes" className="text-cyber-cyan hover:underline">
                查看完整知识星图 →
              </Link>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
