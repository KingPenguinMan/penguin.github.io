'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  FileText,
  Folder,
  FolderOpen,
  GitFork,
  Hash,
  Layers,
  Link2,
  Lock,
  SlidersHorizontal,
} from 'lucide-react';
import type {
  RealGraphEdge,
  RealGraphNode,
  RealPostSummary,
  RealTaxonomyFolder,
} from '@/lib/posts';
import { KnowledgeGraph } from '@/components/notes/KnowledgeGraph';
import { cn } from '@/lib/utils';

interface NotesWorkspaceProps {
  posts: RealPostSummary[];
  taxonomy: RealTaxonomyFolder[];
  tags: { name: string; count: number }[];
  graphNodes: RealGraphNode[];
  graphEdges: RealGraphEdge[];
}

export function NotesWorkspace({
  posts,
  taxonomy,
  tags,
  graphNodes,
  graphEdges,
}: NotesWorkspaceProps) {
  const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    taxonomy.forEach((f, idx) => {
      initial[f.id] = idx < 3;
    });
    return initial;
  });
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [backlinkHubOnly, setBacklinkHubOnly] = useState(false);
  const [activeNodeId, setActiveNodeId] = useState<string | null>(posts[0]?.slug || null);
  const [mobileTreeOpen, setMobileTreeOpen] = useState(false);

  const toggleFolder = (id: string) => {
    setExpandedFolders((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredNotes = useMemo(() => {
    let list = [...posts];
    if (selectedCategory) {
      list = list.filter((n) => n.category === selectedCategory);
    }
    if (selectedTag) {
      list = list.filter((n) => n.tags.includes(selectedTag));
    }
    if (backlinkHubOnly) {
      list = list.sort((a, b) => b.backlinksCount - a.backlinksCount).filter((n) => n.backlinksCount >= 2);
    }
    return list;
  }, [posts, selectedCategory, selectedTag, backlinkHubOnly]);

  const clearFilters = () => {
    setSelectedCategory(null);
    setSelectedTag(null);
    setBacklinkHubOnly(false);
  };

  const TaxonomyContent = (
    <div className="garden-card rounded-2xl p-4 flex flex-col justify-between h-full gap-5">
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-[var(--card-border)] pb-3">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-cyber-cyan" />
            <div>
              <h2 className="text-xs font-semibold text-ink">知识库目录</h2>
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted">TAXONOMY</p>
            </div>
          </div>
          {(selectedCategory || selectedTag || backlinkHubOnly) && (
            <button
              type="button"
              onClick={clearFilters}
              className="font-mono text-[10px] text-cyber-cyan hover:underline"
            >
              全部
            </button>
          )}
        </div>

        <div className="space-y-1">
          <button
            type="button"
            onClick={clearFilters}
            className={cn(
              'w-full flex items-center justify-between rounded-lg px-2.5 py-2 text-xs transition-colors',
              !selectedCategory && !selectedTag && !backlinkHubOnly
                ? 'bg-cyber-cyan/12 text-cyber-cyan font-medium border border-cyber-cyan/30'
                : 'text-muted hover:text-ink hover:bg-surface/50 border border-transparent'
            )}
          >
            <span className="flex items-center gap-2">
              <FolderOpen className="h-3.5 w-3.5" />
              全部文章节点
            </span>
            <span className="font-mono text-[10px]">{posts.length}</span>
          </button>

          {taxonomy.map((folder) => {
            const isOpen = !!expandedFolders[folder.id];
            const isSelected = selectedCategory === folder.category;
            return (
              <div key={folder.id} className="space-y-0.5">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => toggleFolder(folder.id)}
                    className="p-1 text-muted hover:text-cyber-cyan"
                    aria-label="展开折叠目录"
                  >
                    {isOpen ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedTag(null);
                      setBacklinkHubOnly(false);
                      setSelectedCategory((prev) =>
                        prev === folder.category ? null : folder.category
                      );
                    }}
                    className={cn(
                      'flex-1 flex items-center justify-between rounded-lg px-2 py-1.5 text-xs transition-colors',
                      isSelected
                        ? 'bg-cyber-cyan/12 text-cyber-cyan font-medium'
                        : 'text-ink/85 hover:bg-surface/50'
                    )}
                  >
                    <span className="flex items-center gap-2 truncate">
                      {isOpen ? (
                        <FolderOpen className="h-3.5 w-3.5 text-cyber-cyan/80 shrink-0" />
                      ) : (
                        <Folder className="h-3.5 w-3.5 text-muted shrink-0" />
                      )}
                      <span className="truncate">{folder.name}</span>
                    </span>
                    <span className="font-mono text-[10px] text-muted">{folder.count}</span>
                  </button>
                </div>

                {isOpen && (
                  <div className="ml-6 pl-2.5 border-l border-[var(--card-border)] space-y-0.5">
                    {folder.children.map((child) => (
                      <Link
                        key={child.id}
                        href={`/notes/${child.slug}`}
                        onMouseEnter={() => setActiveNodeId(child.slug)}
                        className={cn(
                          'flex items-center justify-between gap-1 rounded-md px-2 py-1 text-[11px] transition-colors',
                          activeNodeId === child.slug
                            ? 'text-cyber-cyan bg-cyber-cyan/10'
                            : 'text-muted hover:text-ink hover:bg-surface/40'
                        )}
                      >
                        <span className="truncate">{child.name}</span>
                        {child.isEncrypted && <Lock className="h-2.5 w-2.5 shrink-0 text-cyber-amber" />}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="border-t border-[var(--card-border)] pt-3.5">
          <div className="flex items-center gap-1.5 mb-2.5 font-mono text-[10px] uppercase tracking-wider text-muted">
            <Hash className="h-3 w-3 text-cyber-purple" />
            <span>标签索引 // TAG INDEX</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {tags.slice(0, 12).map((t) => {
              const active = selectedTag === t.name;
              return (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(null);
                    setBacklinkHubOnly(false);
                    setSelectedTag((prev) => (prev === t.name ? null : t.name));
                  }}
                  className={cn(
                    'rounded-md border px-2 py-0.5 font-mono text-[10px] transition-all',
                    active
                      ? 'border-cyber-purple bg-cyber-purple/15 text-cyber-purple'
                      : 'border-[var(--card-border)] bg-surface/40 text-muted hover:border-cyber-cyan/40 hover:text-ink'
                  )}
                >
                  #{t.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          setSelectedCategory(null);
          setSelectedTag(null);
          setBacklinkHubOnly((prev) => !prev);
        }}
        className={cn(
          'w-full flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs transition-all',
          backlinkHubOnly
            ? 'border-cyber-purple bg-cyber-purple/15 text-cyber-purple shadow-cyber-purple'
            : 'border-[var(--card-border)] bg-surface/50 text-ink hover:border-cyber-purple/50 hover:text-cyber-purple'
        )}
      >
        <span className="flex items-center gap-2 font-medium">
          <GitFork className="h-4 w-4 text-cyber-purple" />
          反向链接索引 (核心枢纽)
        </span>
        <span className="font-mono text-[10px]">≥2 links</span>
      </button>
    </div>
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyber-cyan">
            02 // WIKI &amp; BIDIRECTIONAL GRAPH
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-ink mt-0.5">知识库 · 双向链接星图</h1>
        </div>
        <button
          type="button"
          onClick={() => setMobileTreeOpen((v) => !v)}
          className="lg:hidden inline-flex items-center gap-1.5 rounded-xl border border-[var(--card-border)] bg-surface/70 px-3 py-2 font-mono text-xs text-ink"
        >
          <SlidersHorizontal className="h-3.5 w-3.5 text-cyber-cyan" />
          {mobileTreeOpen ? '收起目录树' : '展开知识目录'}
        </button>
      </div>

      {mobileTreeOpen && <div className="lg:hidden">{TaxonomyContent}</div>}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <aside className="hidden lg:block lg:col-span-3">{TaxonomyContent}</aside>

        <section className="lg:col-span-4 flex flex-col">
          <div className="garden-card rounded-2xl p-4 flex-1 flex flex-col">
            <div className="flex items-center justify-between border-b border-[var(--card-border)] pb-3 mb-3.5">
              <div>
                <h2 className="text-xs font-semibold text-ink">真实笔记归档</h2>
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  NOTE ARCHIVE · {filteredNotes.length} 篇
                </p>
              </div>
              <span className="font-mono text-[10px] text-cyber-cyan">悬浮同步右侧星图</span>
            </div>

            <div className="space-y-3 overflow-y-auto max-h-[640px] pr-1">
              {filteredNotes.map((note, idx) => {
                const isSelected = activeNodeId === note.slug;
                return (
                  <motion.div
                    key={note.slug}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22, delay: idx * 0.03 }}
                    onMouseEnter={() => setActiveNodeId(note.slug)}
                    onClick={() => setActiveNodeId(note.slug)}
                    className={cn(
                      'group cursor-pointer rounded-xl border p-3.5 transition-all',
                      isSelected
                        ? 'border-cyber-cyan/60 bg-cyber-cyan/8 shadow-cyber-glow'
                        : 'border-[var(--card-border)] bg-surface/45 hover:border-cyber-cyan/40'
                    )}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <Link
                        href={`/notes/${note.slug}`}
                        className="text-sm font-semibold leading-snug text-ink group-hover:text-cyber-cyan transition-colors"
                      >
                        <span className="font-mono text-xs text-cyber-cyan mr-1.5">
                          {note.prefix}
                        </span>
                        {note.title}
                      </Link>
                      <Link
                        href={`/notes/${note.slug}`}
                        aria-label={`阅读 ${note.title}`}
                        className="shrink-0 p-1 rounded-md text-muted hover:text-cyber-cyan hover:bg-cyber-cyan/10 transition-colors"
                      >
                        {note.isEncrypted ? (
                          <Lock className="h-3.5 w-3.5 text-cyber-amber" />
                        ) : (
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        )}
                      </Link>
                    </div>

                    <p className="text-xs leading-relaxed text-muted line-clamp-2 mb-3">
                      {note.excerpt}
                    </p>

                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-muted">
                      <div className="flex flex-wrap gap-1">
                        {note.tags.slice(0, 2).map((t) => (
                          <span
                            key={t}
                            className="rounded bg-surface/70 border border-[var(--card-border)] px-1.5 py-0.5 text-[10px]"
                          >
                            #{t}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="inline-flex items-center gap-1 text-cyber-purple">
                          <Link2 className="h-3 w-3" />
                          {note.backlinksCount}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <FileText className="h-3 w-3" />
                          {note.wordCount > 1000 ? `${(note.wordCount / 1000).toFixed(1)}k` : note.wordCount}字
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="lg:col-span-5 flex flex-col">
          <KnowledgeGraph
            initialNodes={graphNodes}
            edges={graphEdges}
            activeNodeId={activeNodeId}
            onSelectNode={setActiveNodeId}
          />
        </section>
      </div>
    </div>
  );
}
