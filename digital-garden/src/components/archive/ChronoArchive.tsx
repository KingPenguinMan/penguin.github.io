'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts';
import {
  ArrowUpRight,
  Calendar,
  Clock,
  Download,
  FileText,
  Layers,
  Lock,
} from 'lucide-react';
import type { RealDownloadFile, RealPostSummary } from '@/lib/posts';
import { cn } from '@/lib/utils';

interface ChronoArchiveProps {
  posts: RealPostSummary[];
  categories: { name: string; count: number; totalWords: number }[];
  monthlyStats: { month: string; posts: number; wordsK: number }[];
  downloads: RealDownloadFile[];
}

export function ChronoArchive({
  posts,
  categories,
  monthlyStats,
  downloads,
}: ChronoArchiveProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const filteredPosts = useMemo(() => {
    if (selectedCategory === 'ALL') return posts;
    return posts.filter((p) => p.category === selectedCategory);
  }, [posts, selectedCategory]);

  const totalWords = useMemo(
    () => posts.reduce((acc, p) => acc + p.wordCount, 0),
    [posts]
  );

  return (
    <div className="space-y-6">
      {/* Header + Real Category Tabs */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyber-amber">
            03 // CHRONOLOGICAL ARCHIVE
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-ink mt-0.5">
            时间归档 · 全部 {posts.length} 篇文章
          </h1>
        </div>

        <div className="flex flex-wrap gap-1.5 rounded-xl border border-[var(--card-border)] bg-surface/60 p-1.5 backdrop-blur-md">
          <button
            type="button"
            onClick={() => setSelectedCategory('ALL')}
            className={cn(
              'rounded-lg px-3 py-1.5 font-mono text-[11px] font-medium transition-all',
              selectedCategory === 'ALL'
                ? 'bg-cyber-cyan/16 text-cyber-cyan border border-cyber-cyan/40 shadow-cyber-glow'
                : 'text-muted hover:text-ink border border-transparent'
            )}
          >
            ALL ({posts.length})
          </button>
          {categories.map((cat) => {
            const active = selectedCategory === cat.name;
            return (
              <button
                key={cat.name}
                type="button"
                onClick={() => setSelectedCategory(cat.name)}
                className={cn(
                  'rounded-lg px-3 py-1.5 font-mono text-[11px] font-medium transition-all',
                  active
                    ? 'bg-cyber-cyan/16 text-cyber-cyan border border-cyber-cyan/40 shadow-cyber-glow'
                    : 'text-muted hover:text-ink border border-transparent'
                )}
              >
                {cat.name} ({cat.count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Main 2-Column Archive Layout: Timeline + Real Downloads */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Chronological Timeline of All Real Posts */}
        <section className="lg:col-span-8">
          <div className="relative space-y-4 before:absolute before:left-[11px] before:top-3 before:bottom-3 before:w-[1.5px] before:bg-gradient-to-b before:from-cyber-cyan/70 before:via-cyber-purple/45 before:to-transparent">
            {filteredPosts.map((post, idx) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, delay: idx * 0.03 }}
                className="relative pl-8"
              >
                <span className="absolute left-[6px] top-5 h-3 w-3 rounded-full bg-cyber-cyan shadow-[0_0_12px_var(--accent-cyan-glow)] ring-4 ring-[var(--bg-base)]" />

                <Link
                  href={`/notes/${post.slug}`}
                  className="group block garden-card garden-card-hover rounded-2xl p-4 sm:p-5 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-muted">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex items-center gap-1 text-cyber-cyan">
                        <Calendar className="h-3 w-3" />
                        {post.dateTime}
                      </span>
                      <span className="rounded border border-cyber-purple/30 bg-cyber-purple/10 px-1.5 py-0.5 text-[10px] text-cyber-purple">
                        {post.category}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      {post.isEncrypted ? (
                        <span className="inline-flex items-center gap-1 text-cyber-amber">
                          <Lock className="h-3 w-3" />
                          AES-256-GCM 加密
                        </span>
                      ) : (
                        <>
                          <span className="inline-flex items-center gap-1">
                            <FileText className="h-3 w-3" />
                            {post.wordCount} 字
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {post.readTime}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start justify-between gap-3">
                    <h2 className="text-base font-semibold text-ink group-hover:text-cyber-cyan transition-colors leading-snug">
                      <span className="font-mono text-xs text-cyber-cyan mr-1.5">{post.prefix}</span>
                      {post.title}
                    </h2>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted group-hover:text-cyber-cyan transition-colors mt-0.5" />
                  </div>

                  <p className="text-xs leading-relaxed text-muted line-clamp-2">
                    {post.excerpt}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[var(--card-border)] bg-surface/50 px-2 py-0.5 font-mono text-[10px] text-muted"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Right Sidebar: Real Companion Downloads */}
        <aside className="lg:col-span-4 space-y-5 sticky top-20">
          <div className="garden-card rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-[var(--card-border)] pb-3">
              <div className="flex items-center gap-2">
                <Download className="h-4 w-4 text-cyber-emerald" />
                <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                  LOCAL ATTACHMENTS
                </h2>
              </div>
              <span className="font-mono text-[10px] text-cyber-emerald">{downloads.length} FILES</span>
            </div>

            <p className="text-xs text-muted leading-relaxed">
              收录于 <code className="font-mono text-cyber-cyan">source/downloads/</code> 的真实配套脚本与配置文件，点击即可查看或下载。
            </p>

            <div className="space-y-2">
              {downloads.map((file) => (
                <a
                  key={file.href}
                  href={file.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-2 rounded-xl border border-[var(--card-border)] bg-surface/45 px-3 py-2 font-mono text-[11px] text-ink hover:border-cyber-emerald/50 hover:text-cyber-emerald transition-colors"
                >
                  <div className="min-w-0">
                    <div className="truncate font-medium">{file.name}</div>
                    <div className="text-[9px] text-muted">{file.group}</div>
                  </div>
                  <span className="shrink-0 text-[10px] text-muted group-hover:text-cyber-emerald">
                    {(file.sizeBytes / 1024).toFixed(1)} KB ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Bottom Real Publishing Stats Chart */}
      <section className="garden-card rounded-2xl p-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-cyber-emerald" />
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                REAL PUBLISHING STATS (2026)
              </h2>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-xl border border-[var(--card-border)] bg-surface/45 p-3 text-center">
                <div className="font-mono text-xl font-bold text-cyber-cyan">{posts.length}</div>
                <div className="font-mono text-[9px] text-muted mt-0.5">POSTS</div>
              </div>
              <div className="rounded-xl border border-[var(--card-border)] bg-surface/45 p-3 text-center">
                <div className="font-mono text-xl font-bold text-cyber-purple">
                  {(totalWords / 1000).toFixed(1)}k
                </div>
                <div className="font-mono text-[9px] text-muted mt-0.5">WORDS</div>
              </div>
              <div className="rounded-xl border border-[var(--card-border)] bg-surface/45 p-3 text-center">
                <div className="font-mono text-xl font-bold text-cyber-emerald">{downloads.length}</div>
                <div className="font-mono text-[9px] text-muted mt-0.5">FILES</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 h-32">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyStats} barGap={4}>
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
                <Bar dataKey="posts" name="发布篇数" fill="#00F0FF" radius={[4, 4, 0, 0]} />
                <Bar dataKey="wordsK" name="千字数" fill="#A855F7" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>
    </div>
  );
}
