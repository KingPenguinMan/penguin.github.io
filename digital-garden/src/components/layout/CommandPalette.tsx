'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Command } from 'cmdk';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Compass,
  FileText,
  Hash,
  Lock,
  Palette,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { useAppearance } from '@/components/providers/AppearanceProvider';
import { CASUAL_THOUGHTS, NAV_ITEMS } from '@/data/mock-garden';
import type { RealPostSummary } from '@/lib/posts';

interface CommandPaletteProps {
  posts: RealPostSummary[];
  tags: { name: string; count: number }[];
}

export function CommandPalette({ posts, tags }: CommandPaletteProps) {
  const router = useRouter();
  const { commandOpen, setCommandOpen, setStudioOpen } = useAppearance();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && commandOpen) {
        setCommandOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [commandOpen, setCommandOpen]);

  const navigate = (href: string) => {
    setCommandOpen(false);
    router.push(href);
  };

  return (
    <AnimatePresence>
      {commandOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4"
          role="dialog"
          aria-label="全局命令检索"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCommandOpen(false)}
            className="fixed inset-0 bg-black/55 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-cyber-cyan/35 bg-[var(--surface-elevated)] backdrop-blur-xl shadow-2xl"
          >
            <Command label="Digital Garden Command Menu" className="flex flex-col">
              <div className="flex items-center gap-3 border-b border-[var(--card-border)] px-4 py-3.5">
                <Search className="h-4 w-4 text-cyber-cyan shrink-0" />
                <Command.Input
                  autoFocus
                  placeholder="搜索真实文章、技术笔记、标签或页面路由..."
                  className="w-full bg-transparent text-sm text-ink placeholder:text-muted/70 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setCommandOpen(false)}
                  className="flex items-center gap-1 rounded-md border border-[var(--card-border)] px-2 py-0.5 font-mono text-[10px] text-muted hover:text-cyber-cyan hover:border-cyber-cyan/40 transition-colors"
                >
                  ESC
                  <X className="h-3 w-3" />
                </button>
              </div>

              <Command.List className="max-h-[60vh] overflow-y-auto p-2.5 space-y-2">
                <Command.Empty className="py-10 text-center font-mono text-xs text-muted">
                  未检索到匹配节点 // NO MATCHING NODES FOUND
                </Command.Empty>

                <Command.Group
                  heading={`全部文章与笔记 // POSTS (${posts.length})`}
                  className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-muted"
                >
                  {posts.map((post) => (
                    <Command.Item
                      key={post.slug}
                      value={`${post.title} ${post.tags.join(' ')} ${post.category} ${post.excerpt}`}
                      onSelect={() => navigate(`/notes/${post.slug}`)}
                      className="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm text-ink cursor-pointer transition-colors aria-selected:bg-cyber-cyan/12 aria-selected:text-cyber-cyan"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        {post.isEncrypted ? (
                          <Lock className="h-4 w-4 shrink-0 text-cyber-amber" />
                        ) : (
                          <FileText className="h-4 w-4 shrink-0 text-cyber-cyan/80" />
                        )}
                        <div className="min-w-0">
                          <div className="truncate font-medium">
                            <span className="font-mono text-xs text-cyber-cyan mr-1.5">{post.prefix}</span>
                            {post.title}
                          </div>
                          <div className="truncate text-xs text-muted">{post.excerpt}</div>
                        </div>
                      </div>
                      <span className="shrink-0 font-mono text-[10px] text-muted">
                        {post.date}
                      </span>
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Group
                  heading="灵感碎片 // THOUGHTS"
                  className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-muted"
                >
                  {CASUAL_THOUGHTS.slice(0, 3).map((t) => (
                    <Command.Item
                      key={t.id}
                      value={`${t.content} ${t.tags.join(' ')} ${t.mood}`}
                      onSelect={() => navigate('/thoughts')}
                      className="flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm text-ink cursor-pointer transition-colors aria-selected:bg-cyber-purple/15 aria-selected:text-cyber-purple"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Sparkles className="h-3.5 w-3.5 shrink-0 text-cyber-purple" />
                        <span className="truncate text-xs">{t.content}</span>
                      </div>
                      <span className="shrink-0 font-mono text-[10px] text-muted">{t.timestamp}</span>
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Group
                  heading="页面导航 // ROUTES"
                  className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-muted"
                >
                  {NAV_ITEMS.map((item) => (
                    <Command.Item
                      key={item.id}
                      value={`${item.code} ${item.label} ${item.en}`}
                      onSelect={() => navigate(item.href)}
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-ink cursor-pointer transition-colors aria-selected:bg-cyber-cyan/12 aria-selected:text-cyber-cyan"
                    >
                      <div className="flex items-center gap-2.5">
                        <Compass className="h-3.5 w-3.5 text-muted" />
                        <span className="font-mono text-xs text-cyber-cyan">{item.code} //</span>
                        <span>{item.label}</span>
                      </div>
                      <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
                    </Command.Item>
                  ))}
                  <Command.Item
                    value="外观设置 主题 深色 浅色 壁纸 Appearance Studio"
                    onSelect={() => {
                      setCommandOpen(false);
                      setStudioOpen(true);
                    }}
                    className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-ink cursor-pointer transition-colors aria-selected:bg-cyber-cyan/12 aria-selected:text-cyber-cyan"
                  >
                    <div className="flex items-center gap-2.5">
                      <Palette className="h-3.5 w-3.5 text-cyber-amber" />
                      <span>打开外观控制中心（切换深浅主题 / 自定义壁纸）</span>
                    </div>
                    <span className="font-mono text-[10px] text-cyber-amber">STUDIO</span>
                  </Command.Item>
                </Command.Group>

                <Command.Group
                  heading="热门标签 // TAGS"
                  className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-muted"
                >
                  <div className="flex flex-wrap gap-1.5 px-2.5 py-1">
                    {tags.slice(0, 12).map((tag) => (
                      <Command.Item
                        key={tag.name}
                        value={`#${tag.name}`}
                        onSelect={() => navigate('/notes')}
                        className="inline-flex items-center gap-1 rounded-md border border-[var(--card-border)] px-2 py-1 font-mono text-[11px] text-muted cursor-pointer aria-selected:border-cyber-cyan aria-selected:text-cyber-cyan"
                      >
                        <Hash className="h-3 w-3" />
                        {tag.name}
                      </Command.Item>
                    ))}
                  </div>
                </Command.Group>
              </Command.List>

              <div className="flex items-center justify-between border-t border-[var(--card-border)] px-4 py-2 font-mono text-[10px] text-muted">
                <span>↑↓ 选择 · ↵ 打开 · ESC 关闭</span>
                <span className="text-cyber-cyan">PENGUINMAN // 128374.XYZ</span>
              </div>
            </Command>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
