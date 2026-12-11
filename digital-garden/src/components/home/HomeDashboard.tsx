'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Clock,
  Cpu,
  Download,
  FolderOpen,
  GitBranch,
  Hash,
  Link2,
  Lock,
  RefreshCw,
  Search,
  X,
} from 'lucide-react';
import type { RealDownloadFile, RealHeatmapDay, RealPostSummary } from '@/lib/posts';
import { useAppearance } from '@/components/providers/AppearanceProvider';
import { GrowthHeatmap } from '@/components/home/GrowthHeatmap';
import { cn } from '@/lib/utils';

interface HomeDashboardProps {
  posts: RealPostSummary[];
  tags: { name: string; count: number }[];
  categories: { name: string; count: number; totalWords: number }[];
  downloads: RealDownloadFile[];
  heatmap: RealHeatmapDay[];
  stats: {
    notesCount: number;
    totalWords: number;
    totalBacklinks: number;
    categoriesCount: number;
    tagsCount: number;
    downloadsCount: number;
    encryptedCount: number;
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
  budding: { label: '笔记', color: 'bg-cyber-cyan text-cyber-cyan' },
  seedling: { label: '速记', color: 'bg-cyber-amber text-cyber-amber' },
};

export function HomeDashboard({
  posts,
  tags,
  categories,
  downloads,
  heatmap,
  stats,
}: HomeDashboardProps) {
  const { setCommandOpen } = useAppearance();
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);

  const telemetryCards = [
    {
      key: 'notes',
      label: 'Posts',
      zh: '全部文章',
      value: String(stats.notesCount),
      delta: `${stats.encryptedCount} 加密`,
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
      zh: '文章标签',
      value: String(stats.tagsCount),
      delta: `${stats.categoriesCount} 分类`,
      accent: 'amber' as const,
    },
    {
      key: 'downloads',
      label: 'Files',
      zh: '配套附件',
      value: String(stats.downloadsCount),
      delta: 'LOCAL',
      accent: 'emerald' as const,
    },
  ];

  const filteredNotes = useMemo(() => {
    const list = selectedFilter
      ? posts.filter((n) => n.tags.includes(selectedFilter) || n.category === selectedFilter)
      : posts;
    return list.slice(0, 4);
  }, [posts, selectedFilter]);

  const recentSyncs = useMemo(() => posts.slice(0, 4), [posts]);

  const toggleFilter = (val: string) => {
    setSelectedFilter((prev) => (prev === val ? null : val));
  };

  return (
    <div className="space-y-6">
      {/* ==================== TOP GLOBAL SEARCH ENTRY ==================== */}
      <motion.section
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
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
                检索 PenguinMan 全部 {posts.length} 篇技术教程、排障实录与安全笔记...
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

        {selectedFilter && (
          <div className="mt-3 flex items-center justify-center gap-2 font-mono text-xs">
            <span className="text-muted">当前筛选：</span>
            <button
              type="button"
              onClick={() => setSelectedFilter(null)}
              className="inline-flex items-center gap-1.5 rounded-full border border-cyber-cyan/45 bg-cyber-cyan/12 px-3 py-0.5 text-cyber-cyan hover:bg-cyber-cyan/20 transition-colors"
            >
              <span>#{selectedFilter}</span>
              <X className="h-3 w-3" />
            </button>
          </div>
        )}
      </motion.section>

      {/* ==================== MAIN 3-COLUMN BENTO GRID ==================== */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* LEFT COLUMN: REAL GARDEN TELEMETRY + REAL TAG CLOUD */}
        <motion.aside
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.04 }}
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
                <span className="font-mono text-[10px] text-cyber-emerald">REAL DATA</span>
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

            <div className="border-t border-[var(--card-border)] pt-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1.5">
                  <Hash className="h-3.5 w-3.5 text-cyber-cyan" />
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink">
                    TAGS // 真实标签
                  </span>
                </div>
                {selectedFilter && (
                  <button
                    type="button"
                    onClick={() => setSelectedFilter(null)}
                    className="font-mono text-[10px] text-cyber-cyan hover:underline"
                  >
                    重置
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {tags.map((tag) => {
                  const active = selectedFilter === tag.name;
                  return (
                    <button
                      key={tag.name}
                      type="button"
                      onClick={() => toggleFilter(tag.name)}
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
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.08 }}
          className="lg:col-span-6 flex flex-col"
        >
          <div className="garden-card rounded-2xl p-5 flex-1 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <GitBranch className="h-4 w-4 text-cyber-cyan" />
                <h2 className="text-sm font-semibold text-ink">最近更新文章</h2>
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  / LATEST POSTS
                </span>
              </div>
              <Link
                href="/notes"
                className="inline-flex items-center gap-1 font-mono text-[11px] text-cyber-cyan hover:underline"
              >
                <span>查看全部 {posts.length} 篇</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {filteredNotes.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--card-border)] py-12 text-center">
                <p className="font-mono text-xs text-muted">该筛选条件下暂无文章</p>
                <button
                  type="button"
                  onClick={() => setSelectedFilter(null)}
                  className="mt-2 font-mono text-xs text-cyber-cyan hover:underline"
                >
                  查看全部文章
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
                            .sort((a, b) => (a === selectedFilter ? -1 : b === selectedFilter ? 1 : 0))
                            .slice(0, 2)
                            .map((t) => (
                              <span
                                key={t}
                                className={cn(
                                  'rounded-md border px-1.5 py-0.5 font-mono text-[10px] truncate',
                                  t === selectedFilter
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

        {/* RIGHT COLUMN: REAL CATEGORIES + REAL LOCAL DOWNLOAD ATTACHMENTS */}
        <motion.aside
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.12 }}
          className="lg:col-span-3 flex flex-col gap-5"
        >
          <div className="garden-card garden-card-hover rounded-2xl p-5 flex-1 flex flex-col justify-between gap-5">
            {/* Real Categories */}
            <div>
              <div className="flex items-center justify-between mb-3.5">
                <div className="flex items-center gap-2">
                  <FolderOpen className="h-4 w-4 text-cyber-purple" />
                  <h2 className="text-sm font-semibold text-ink">分类目录</h2>
                </div>
                <Link href="/notes" className="font-mono text-[11px] text-cyber-purple hover:underline">
                  星图 →
                </Link>
              </div>

              <div className="space-y-2">
                {categories.map((cat) => {
                  const active = selectedFilter === cat.name;
                  return (
                    <button
                      key={cat.name}
                      type="button"
                      onClick={() => toggleFilter(cat.name)}
                      className={cn(
                        'w-full flex items-center justify-between rounded-xl border px-3 py-2 text-xs transition-all',
                        active
                          ? 'border-cyber-purple bg-cyber-purple/15 text-cyber-purple'
                          : 'border-[var(--card-border)] bg-surface/45 text-ink hover:border-cyber-cyan/45'
                      )}
                    >
                      <span className="font-medium truncate">{cat.name}</span>
                      <span className="font-mono text-[10px] text-muted">
                        {cat.count} 篇 · {cat.totalWords > 1000 ? `${(cat.totalWords / 1000).toFixed(1)}k` : cat.totalWords}字
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Real Local Download Attachments */}
            {downloads.length > 0 && (
              <div className="border-t border-[var(--card-border)] pt-4">
                <div className="flex items-center justify-between mb-2.5">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink">
                    <Download className="h-3.5 w-3.5 text-cyber-emerald" />
                    <span>DOWNLOADS // 附件</span>
                  </div>
                  <span className="font-mono text-[10px] text-muted">{downloads.length}</span>
                </div>
                <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                  {downloads.map((file) => (
                    <a
                      key={file.href}
                      href={file.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 rounded-lg border border-[var(--card-border)] bg-surface/40 px-2.5 py-1.5 font-mono text-[10px] text-muted hover:border-cyber-emerald/50 hover:text-cyber-emerald transition-colors"
                    >
                      <span className="truncate">{file.name}</span>
                      <span className="shrink-0 opacity-70">{(file.sizeBytes / 1024).toFixed(1)}KB</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.aside>
      </section>

      {/* ==================== BOTTOM DUAL MODULES ==================== */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.16 }}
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
                    RECENT POSTS
                  </h2>
                  <span className="text-xs text-muted">// 最近发布</span>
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
                        {post.isEncrypted
                          ? 'AES-256-GCM 加密文章'
                          : `${post.wordCount} 字 · ${post.readTime} · ${post.tags
                              .slice(0, 3)
                              .map((t) => `#${t}`)
                              .join(' ')}`}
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
              <span>TOTAL: <strong className="text-cyber-emerald">{posts.length} POSTS</strong></span>
              <Link href="/archive" className="text-cyber-cyan hover:underline">
                查看完整时间归档 →
              </Link>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
