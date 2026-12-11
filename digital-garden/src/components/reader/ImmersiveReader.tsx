'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Calendar,
  Clock,
  Download,
  KeyRound,
  Link2,
  ListTree,
  Lock,
  MessageSquareQuote,
  ShieldAlert,
  Unlock,
} from 'lucide-react';
import type { EncryptedPayload, RealPostDetail } from '@/lib/posts';
import { cn } from '@/lib/utils';

function base64ToBytes(b64: string): Uint8Array {
  const binary = window.atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function decryptPayload(payload: EncryptedPayload, password: string): Promise<string> {
  const enc = new TextEncoder();
  const keyMaterial = await window.crypto.subtle.importKey(
    'raw',
    enc.encode(password),
    { name: 'PBKDF2' },
    false,
    ['deriveKey']
  );

  const key = await window.crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: base64ToBytes(payload.salt).buffer as ArrayBuffer,
      iterations: payload.iterations,
      hash: 'SHA-256',
    },
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    false,
    ['decrypt']
  );

  const decryptedBuffer = await window.crypto.subtle.decrypt(
    {
      name: 'AES-GCM',
      iv: base64ToBytes(payload.iv).buffer as ArrayBuffer,
    },
    key,
    base64ToBytes(payload.ciphertext).buffer as ArrayBuffer
  );

  return new TextDecoder().decode(decryptedBuffer);
}

export function ImmersiveReader({ article }: { article: RealPostDetail }) {
  const proseRef = useRef<HTMLDivElement>(null);
  const [activeHeading, setActiveHeading] = useState<string>(article.outline[0]?.id || '');
  const [progress, setProgress] = useState<number>(0);
  const [mobileOutlineOpen, setMobileOutlineOpen] = useState(false);

  // Encrypted post state
  const [passwordInput, setPasswordInput] = useState('');
  const [decryptedHtml, setDecryptedHtml] = useState<string | null>(null);
  const [decryptError, setDecryptError] = useState<string | null>(null);
  const [decrypting, setDecrypting] = useState(false);

  const renderedHtml = article.isEncrypted ? decryptedHtml : article.html;

  // Bind scroll progress + heading scroll-spy
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop;
      const maxScroll = Math.max(1, doc.scrollHeight - doc.clientHeight);
      setProgress(Math.min(100, Math.max(0, Math.round((scrollTop / maxScroll) * 100))));

      let current = article.outline[0]?.id || '';
      for (const item of article.outline) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= 140) {
          current = item.id;
        }
      }
      setActiveHeading(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [article.outline, renderedHtml]);

  // Event delegation for 1-click COPY buttons inside rendered Markdown code blocks
  useEffect(() => {
    const container = proseRef.current;
    if (!container) return;

    const onClick = async (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target || !target.classList.contains('dg-code-copy')) return;
      const block = target.closest('.dg-code-block') as HTMLElement | null;
      const encoded = block?.getAttribute('data-code');
      if (!encoded) return;
      try {
        await navigator.clipboard.writeText(decodeURIComponent(encoded));
        target.textContent = '已复制 ✓';
        target.classList.add('is-copied');
        setTimeout(() => {
          target.textContent = 'COPY';
          target.classList.remove('is-copied');
        }, 1800);
      } catch {
        // Ignore clipboard errors
      }
    };

    container.addEventListener('click', onClick);
    return () => container.removeEventListener('click', onClick);
  }, [renderedHtml]);

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!article.encryptedPayload || !passwordInput.trim()) return;
    setDecrypting(true);
    setDecryptError(null);
    try {
      const html = await decryptPayload(article.encryptedPayload, passwordInput.trim());
      setDecryptedHtml(html);
      setPasswordInput('');
    } catch {
      setDecryptError('密钥校验失败，请检查密码后重试 // ACCESS DENIED');
    } finally {
      setDecrypting(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 font-mono text-xs text-muted">
          <Link
            href="/notes"
            className="inline-flex items-center gap-1.5 text-cyber-cyan hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            返回知识库
          </Link>
          <span>/</span>
          <span>{article.category}</span>
          <span className="hidden sm:inline">/</span>
          <span className="hidden sm:inline text-ink truncate max-w-[300px]">{article.slug}</span>
        </div>

        {article.outline.length > 0 && (
          <button
            type="button"
            onClick={() => setMobileOutlineOpen((v) => !v)}
            className="lg:hidden inline-flex items-center gap-1.5 rounded-xl border border-[var(--card-border)] bg-surface/70 px-3 py-1.5 font-mono text-xs text-ink"
          >
            <ListTree className="h-3.5 w-3.5 text-cyber-cyan" />
            {mobileOutlineOpen ? '收起大纲' : '目录与反链'}
          </button>
        )}
      </div>

      {/* Mobile Outline */}
      {mobileOutlineOpen && article.outline.length > 0 && (
        <div className="lg:hidden garden-card rounded-2xl p-4 space-y-2">
          <div className="font-mono text-[11px] uppercase tracking-wider text-cyber-cyan">
            目录 // OUTLINE
          </div>
          <div className="space-y-1 max-h-64 overflow-y-auto">
            {article.outline.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                onClick={() => setMobileOutlineOpen(false)}
                className={cn(
                  'block rounded-lg px-2.5 py-1 text-xs text-muted hover:text-cyber-cyan hover:bg-cyber-cyan/10',
                  sec.level === 3 && 'pl-5 text-[11px]'
                )}
              >
                {sec.text}
              </a>
            ))}
          </div>
        </div>
      )}

      {/* 3-Column Reading Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN (Sticky): OUTLINE + BACKLINKS */}
        <aside className="hidden lg:flex lg:col-span-3 flex-col gap-4 sticky top-20">
          <div className="garden-card rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-[var(--card-border)] pb-2.5">
              <div className="flex items-center gap-2">
                <ListTree className="h-4 w-4 text-cyber-cyan" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink">
                  目录 // OUTLINE
                </span>
              </div>
              <span className="font-mono text-[10px] text-muted">{article.outline.length}</span>
            </div>

            {article.outline.length === 0 ? (
              <p className="font-mono text-[11px] text-muted">
                {article.isEncrypted && !decryptedHtml ? '解锁后可查看正文内容' : '当前文章为精简笔记格式'}
              </p>
            ) : (
              <nav className="space-y-1 max-h-[42vh] overflow-y-auto pr-1">
                {article.outline.map((sec) => {
                  const active = activeHeading === sec.id;
                  return (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      className={cn(
                        'block rounded-lg border-l-2 py-1.5 text-xs leading-snug transition-all',
                        sec.level === 3 ? 'pl-5 pr-2 text-[11px]' : 'px-3',
                        active
                          ? 'border-cyber-cyan bg-cyber-cyan/10 text-cyber-cyan font-medium'
                          : 'border-transparent text-muted hover:text-ink hover:bg-surface/50'
                      )}
                    >
                      {sec.text}
                    </a>
                  );
                })}
              </nav>
            )}
          </div>

          <div className="garden-card rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-[var(--card-border)] pb-2.5">
              <div className="flex items-center gap-2">
                <Link2 className="h-4 w-4 text-cyber-purple" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink">
                  关联笔记 / BACKLINKS
                </span>
              </div>
              <span className="font-mono text-[10px] text-cyber-purple">
                {article.backlinks.length}
              </span>
            </div>

            {article.backlinks.length === 0 ? (
              <p className="font-mono text-[11px] text-muted">暂无关联反链节点</p>
            ) : (
              <div className="space-y-2.5">
                {article.backlinks.slice(0, 4).map((bl) => (
                  <Link
                    key={bl.slug}
                    href={`/notes/${bl.slug}`}
                    className="group block rounded-xl border border-[var(--card-border)] bg-surface/45 p-3 transition-all hover:border-cyber-purple/50 hover:bg-cyber-purple/8"
                  >
                    <div className="flex items-start justify-between gap-2 text-xs font-medium text-ink group-hover:text-cyber-purple">
                      <span className="leading-snug">{bl.title}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-60 group-hover:opacity-100" />
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-muted">{bl.context}</p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </aside>

        {/* CENTER COLUMN: REAL ARTICLE CONTENT OR AES-GCM VAULT */}
        <motion.article
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="lg:col-span-6 garden-card rounded-2xl p-5 sm:p-8 lg:p-10 space-y-6 min-w-0"
        >
          <header className="space-y-4 border-b border-[var(--card-border)] pb-6">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] text-muted">
              <span className="inline-flex items-center gap-1 rounded-md border border-cyber-emerald/35 bg-cyber-emerald/10 px-2 py-0.5 text-cyber-emerald">
                {article.isEncrypted ? (
                  <>
                    <Lock className="h-3 w-3" />
                    ENCRYPTED
                  </>
                ) : (
                  <>
                    <BookOpen className="h-3 w-3" />
                    {article.category}
                  </>
                )}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {article.dateTime}
              </span>
              {!article.isEncrypted && (
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {article.readTime} · {article.wordCount} 字
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight leading-snug text-ink">
              {article.title}
            </h1>

            {article.excerpt && (
              <p className="text-sm leading-relaxed text-muted">{article.excerpt}</p>
            )}

            <div className="flex flex-wrap gap-1.5 pt-1">
              {article.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-lg border border-cyber-cyan/25 bg-cyber-cyan/10 px-2.5 py-0.5 font-mono text-[11px] text-cyber-sky"
                >
                  #{t}
                </span>
              ))}
            </div>
          </header>

          {/* Body or Encrypted Decryption Terminal */}
          {article.isEncrypted && !decryptedHtml ? (
            <div className="my-6 rounded-2xl border border-cyber-amber/35 bg-cyber-amber/8 p-6 sm:p-8 text-center space-y-5">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-cyber-amber/40 bg-cyber-amber/15 text-cyber-amber shadow-[0_0_24px_-6px_rgba(245,158,11,0.45)]">
                <KeyRound className="h-6 w-6" />
              </div>

              <div className="space-y-1.5">
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyber-amber">
                  AES-256-GCM // CLASSIFIED VAULT
                </div>
                <h2 className="text-lg font-bold text-ink">此文章已端到端加密保护</h2>
                <p className="text-xs text-muted max-w-md mx-auto">
                  正文在构建期已使用 PBKDF2 + AES-256-GCM 加密，未暴露任何明文。输入访问密钥即可在浏览器本地实时解密阅读。
                </p>
              </div>

              <form onSubmit={handleUnlock} className="mx-auto max-w-sm space-y-3">
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="请输入访问密码..."
                  autoComplete="off"
                  className="w-full rounded-xl border border-cyber-cyan/40 bg-surface/80 px-4 py-2.5 text-center font-mono text-sm text-ink placeholder:text-muted/60 focus:border-cyber-cyan focus:outline-none focus:shadow-cyber-glow"
                />
                <button
                  type="submit"
                  disabled={decrypting || !passwordInput.trim()}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-cyber-cyan bg-cyber-cyan/18 px-4 py-2.5 font-mono text-xs font-semibold text-cyber-cyan shadow-cyber-glow hover:bg-cyber-cyan/28 disabled:opacity-45 transition-all"
                >
                  <Unlock className="h-4 w-4" />
                  {decrypting ? 'DECRYPTING...' : '解锁文章 // DECRYPT'}
                </button>
              </form>

              {decryptError && (
                <div className="inline-flex items-center gap-1.5 font-mono text-xs text-rose-400">
                  <ShieldAlert className="h-4 w-4" />
                  <span>{decryptError}</span>
                </div>
              )}
            </div>
          ) : (
            <div
              ref={proseRef}
              className="dg-prose"
              dangerouslySetInnerHTML={{ __html: renderedHtml || '' }}
            />
          )}
        </motion.article>

        {/* RIGHT COLUMN (Sticky): MARGINALIA, DOWNLOADS & LIVE PROGRESS */}
        <aside className="lg:col-span-3 flex flex-col gap-4 sticky top-20">
          <div className="garden-card rounded-2xl p-4 space-y-3">
            <div className="flex items-center gap-2 border-b border-[var(--card-border)] pb-2.5">
              <MessageSquareQuote className="h-4 w-4 text-cyber-amber" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink">
                边注 // MARGINALIA
              </span>
            </div>

            <div className="space-y-3">
              <div className="rounded-xl border border-[var(--card-border)] bg-surface/45 p-3.5 space-y-1.5">
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="text-cyber-amber">SOURCE FILE</span>
                  <span className="text-muted">MARKDOWN</span>
                </div>
                <p className="font-mono text-[11px] text-ink break-all">
                  source/_posts/{article.sourceRelPath}
                </p>
              </div>

              {article.downloads.length > 0 && (
                <div className="rounded-xl border border-cyber-cyan/25 bg-cyber-cyan/8 p-3.5 space-y-2">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold text-cyber-cyan">
                    <Download className="h-3.5 w-3.5" />
                    <span>本文配套文件下载 ({article.downloads.length})</span>
                  </div>
                  <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                    {article.downloads.map((dl) => (
                      <a
                        key={dl.href}
                        href={dl.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-2 rounded-lg border border-[var(--card-border)] bg-surface/60 px-2.5 py-1.5 font-mono text-[10px] text-ink hover:border-cyber-cyan hover:text-cyber-cyan transition-colors"
                      >
                        <span className="truncate">{dl.label}</span>
                        <ArrowUpRight className="h-3 w-3 shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              <div className="rounded-xl border border-[var(--card-border)] bg-surface/45 p-3.5 space-y-1">
                <span className="font-mono text-[10px] text-cyber-purple">GARDEN TIP</span>
                <p className="text-[11px] leading-relaxed text-muted">
                  按 <kbd className="font-mono text-cyber-cyan">Ctrl / Cmd + K</kbd> 可随时在任意页面秒级检索全部文章，或点击右上角「外观」自定义壁纸与毛玻璃透明度。
                </p>
              </div>
            </div>
          </div>

          <div className="garden-card rounded-2xl p-4 space-y-2.5">
            <div className="flex items-center justify-between font-mono text-[11px]">
              <span className="text-muted uppercase tracking-wider">READING PROGRESS</span>
              <span className="text-cyber-cyan font-bold">{progress}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-surface/80 overflow-hidden border border-[var(--card-border)]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-emerald transition-[width] duration-150 shadow-[0_0_12px_var(--accent-cyan-glow)]"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="font-mono text-[10px] text-muted">
              {progress >= 95 ? '● 已完整阅读本篇记录' : '● 沉浸式阅读视窗同步追踪中'}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
