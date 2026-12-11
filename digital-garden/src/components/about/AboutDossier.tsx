'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import {
  ArrowUpRight,
  BookMarked,
  Check,
  Copy,
  Cpu,
  ExternalLink,
  Github,
  Globe,
  Rss,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';
import type { RealPostSummary } from '@/lib/posts';

interface AboutDossierProps {
  posts: RealPostSummary[];
  categoryRadar: { subject: string; score: number; count: number }[];
  aboutHtml: string;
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

const REAL_LINKS = [
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/KingPenguinMan',
    href: SITE_CONFIG.github,
    copyValue: SITE_CONFIG.github,
  },
  {
    id: 'douban',
    label: '豆瓣',
    value: 'douban.com',
    href: SITE_CONFIG.douban,
    copyValue: SITE_CONFIG.douban,
  },
  {
    id: 'rss',
    label: 'RSS / Atom Feed',
    value: `${SITE_CONFIG.domain}/atom.xml`,
    href: '/atom.xml',
    copyValue: `${SITE_CONFIG.url}/atom.xml`,
  },
  {
    id: 'sitemap',
    label: 'Sitemap',
    value: `${SITE_CONFIG.domain}/sitemap.xml`,
    href: '/sitemap.xml',
    copyValue: `${SITE_CONFIG.url}/sitemap.xml`,
  },
];

function LinkIcon({ id }: { id: string }) {
  switch (id) {
    case 'github':
      return <Github className="h-4 w-4 text-cyber-cyan" />;
    case 'douban':
      return <BookMarked className="h-4 w-4 text-cyber-emerald" />;
    case 'rss':
      return <Rss className="h-4 w-4 text-cyber-amber" />;
    default:
      return <Globe className="h-4 w-4 text-cyber-purple" />;
  }
}

export function AboutDossier({
  posts,
  categoryRadar,
  aboutHtml,
  stats,
}: AboutDossierProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      // Ignore clipboard errors
    }
  };

  const repoSpecs = [
    { key: 'SITE', val: SITE_CONFIG.title },
    { key: 'AUTHOR', val: SITE_CONFIG.author },
    { key: 'CODENAME', val: SITE_CONFIG.codename },
    { key: 'DOMAIN', val: SITE_CONFIG.domain },
    { key: 'POSTS', val: `${stats.notesCount} 篇（${stats.encryptedCount} 篇加密）` },
    { key: 'WORDS', val: `${stats.totalWords.toLocaleString()} 字` },
    { key: 'TAXONOMY', val: `${stats.categoriesCount} 分类 · ${stats.tagsCount} 标签` },
    { key: 'ATTACHMENTS', val: `${stats.downloadsCount} 个本地附件` },
  ];

  return (
    <div className="space-y-6">
      <div>
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyber-emerald">
          05 // OPERATOR PROFILE
        </div>
        <h1 className="text-xl sm:text-2xl font-bold text-ink mt-0.5">关于我</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT COLUMN: Real Identity + Real Category Radar */}
        <motion.aside
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28 }}
          className="lg:col-span-4 space-y-5"
        >
          <div className="garden-card garden-card-hover rounded-2xl p-5 space-y-5">
            <div className="flex flex-col items-center text-center">
              <div className="relative mb-3">
                <div className="h-24 w-24 rounded-full p-[2px] bg-gradient-to-tr from-cyber-cyan via-cyber-purple to-cyber-emerald shadow-cyber-glow">
                  <div className="h-full w-full rounded-full bg-[#090D12] flex items-center justify-center overflow-hidden">
                    <Terminal className="h-10 w-10 text-[#00F0FF]" />
                  </div>
                </div>
                <span
                  className="absolute bottom-1 right-1 h-4 w-4 rounded-full bg-cyber-emerald border-2 border-[var(--bg-base)] shadow-[0_0_10px_var(--accent-emerald)]"
                  title="Online"
                />
              </div>

              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyber-cyan">
                {SITE_CONFIG.codename} // SINCE 2026
              </div>
              <h2 className="mt-1 text-lg font-bold text-ink">{SITE_CONFIG.author}</h2>
              <p className="mt-1 font-mono text-xs text-cyber-sky">
                &gt;_ {SITE_CONFIG.subtitle}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-muted max-w-xs">
                {SITE_CONFIG.intro} · {SITE_CONFIG.description}
              </p>
            </div>

            {/* Real Category Distribution Radar */}
            <div className="border-t border-[var(--card-border)] pt-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink">
                  CONTENT RADAR
                </span>
                <span className="font-mono text-[10px] text-cyber-cyan">真实文章分类分布</span>
              </div>
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="70%" data={categoryRadar}>
                    <PolarGrid stroke="rgba(148, 163, 184, 0.22)" />
                    <PolarAngleAxis
                      dataKey="subject"
                      tick={{ fill: '#94A3B8', fontSize: 11 }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'rgba(9, 13, 18, 0.92)',
                        border: '1px solid rgba(0, 240, 255, 0.35)',
                        borderRadius: '10px',
                        fontSize: '11px',
                        fontFamily: 'monospace',
                        color: '#E2E8F0',
                      }}
                    />
                    <Radar
                      name="内容权重"
                      dataKey="score"
                      stroke="#00F0FF"
                      strokeWidth={2}
                      fill="#00F0FF"
                      fillOpacity={0.22}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {aboutHtml && (
            <div className="garden-card rounded-2xl p-5">
              <div
                className="dg-prose"
                dangerouslySetInnerHTML={{ __html: aboutHtml }}
              />
            </div>
          )}
        </motion.aside>

        {/* MIDDLE COLUMN: 100% REAL POST TIMELINE */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, delay: 0.05 }}
          className="lg:col-span-4"
        >
          <div className="garden-card rounded-2xl p-5 space-y-5">
            <div className="flex items-center justify-between border-b border-[var(--card-border)] pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-cyber-cyan" />
                <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                  TIMELINE // 文章轨迹
                </h2>
              </div>
              <span className="font-mono text-[10px] text-muted">{posts.length} NODES</span>
            </div>

            <div className="relative space-y-4 before:absolute before:left-[9px] before:top-2 before:bottom-2 before:w-[1.5px] before:bg-gradient-to-b before:from-cyber-cyan via-cyber-purple/50 to-transparent">
              {posts.map((post, idx) => (
                <div key={post.slug} className="relative pl-7 group">
                  <span
                    className={`absolute left-[4px] top-1.5 h-3 w-3 rounded-full ring-4 ring-[var(--bg-base)] ${
                      idx === 0
                        ? 'bg-cyber-cyan shadow-[0_0_12px_var(--accent-cyan-glow)]'
                        : 'bg-cyber-purple/80 shadow-[0_0_8px_var(--accent-purple-glow)]'
                    }`}
                  />
                  <Link
                    href={`/notes/${post.slug}`}
                    className="block rounded-xl border border-[var(--card-border)] bg-surface/45 p-3.5 transition-colors group-hover:border-cyber-cyan/50"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5 font-mono text-[10px]">
                      <span className="text-cyber-cyan font-semibold">{post.date}</span>
                      <span className="rounded border border-cyber-purple/30 bg-cyber-purple/10 px-1.5 py-0.5 text-[9px] text-cyber-purple">
                        {post.category}
                      </span>
                    </div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-xs sm:text-sm font-semibold text-ink group-hover:text-cyber-cyan leading-snug">
                        {post.title}
                      </h3>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted group-hover:text-cyber-cyan" />
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-muted line-clamp-2">
                      {post.excerpt}
                    </p>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* RIGHT COLUMN: REAL LINKS + REAL SITE SPECS */}
        <motion.aside
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, delay: 0.1 }}
          className="lg:col-span-4 space-y-5"
        >
          <div className="garden-card garden-card-hover rounded-2xl p-5 space-y-3.5">
            <div className="flex items-center justify-between border-b border-[var(--card-border)] pb-3">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                LINKS &amp; FEEDS
              </h2>
              <span className="font-mono text-[10px] text-muted">一键复制</span>
            </div>

            <div className="space-y-2.5">
              {REAL_LINKS.map((item) => {
                const isCopied = copiedId === item.id;
                const isExternal = item.href.startsWith('http');
                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[var(--card-border)] bg-surface/45 px-3.5 py-2.5 hover:border-cyber-cyan/45 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--card-border)] bg-surface/70">
                        <LinkIcon id={item.id} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-ink">{item.label}</div>
                        <div className="truncate font-mono text-[10px] text-muted">{item.value}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleCopy(item.id, item.copyValue)}
                        className="flex h-7 items-center gap-1 rounded-lg border border-[var(--card-border)] px-2 font-mono text-[10px] text-muted hover:border-cyber-cyan/50 hover:text-cyber-cyan transition-colors"
                        title={`复制 ${item.label}`}
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3 w-3 text-cyber-emerald" />
                            <span className="text-cyber-emerald">已复制</span>
                          </>
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                      </button>
                      <a
                        href={item.href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--card-border)] text-muted hover:border-cyber-cyan/50 hover:text-cyber-cyan transition-colors"
                        aria-label={`访问 ${item.label}`}
                      >
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="garden-card garden-card-hover rounded-2xl p-5 space-y-3.5">
            <div className="flex items-center justify-between border-b border-[var(--card-border)] pb-3">
              <div className="flex items-center gap-2">
                <Cpu className="h-4 w-4 text-cyber-purple" />
                <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                  SITE TELEMETRY
                </h2>
              </div>
              <span className="font-mono text-[10px] text-cyber-emerald">LOCAL VAULT</span>
            </div>

            <div className="space-y-2">
              {repoSpecs.map((spec) => (
                <div
                  key={spec.key}
                  className="flex items-center justify-between gap-3 rounded-lg border border-[var(--card-border)] bg-surface/40 px-3 py-2 font-mono text-[11px]"
                >
                  <span className="text-cyber-cyan shrink-0">{spec.key}</span>
                  <span className="text-ink/90 text-right truncate">{spec.val}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.aside>
      </div>
    </div>
  );
}
