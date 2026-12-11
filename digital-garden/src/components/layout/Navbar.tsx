'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Palette, Search, Terminal, X } from 'lucide-react';
import { NAV_ITEMS } from '@/data/mock-garden';
import { useAppearance } from '@/components/providers/AppearanceProvider';
import { cn } from '@/lib/utils';

export function Navbar() {
  const pathname = usePathname();
  const { setCommandOpen, setStudioOpen } = useAppearance();
  const [mobileOpen, setMobileOpen] = useState(false);

  const normPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

  const isRouteActive = (href: string) => {
    const normHref = href === '/' ? '/' : href.replace(/\/+$/, '');
    if (normHref === '/') return normPath === '/';
    if (normHref === '/notes') return normPath === '/notes';
    if (normHref.startsWith('/notes/')) return normPath.startsWith('/notes/') && normPath !== '/notes';
    return normPath === normHref || normPath.startsWith(normHref + '/');
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--card-border)] bg-[rgb(var(--surface-rgb)/0.78)] backdrop-blur-xl transition-colors">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8 gap-3">
        {/* Left: Brand Mark */}
        <Link href="/" className="group flex items-center gap-2.5 shrink-0">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-cyber-cyan/35 bg-cyber-cyan/10 text-cyber-cyan shadow-cyber-glow transition-transform group-hover:scale-105">
            <Terminal className="h-4 w-4" />
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-cyber-emerald shadow-[0_0_8px_var(--accent-emerald)]" />
          </div>
          <div className="flex flex-col">
            <span className="font-mono text-sm font-bold tracking-[0.14em] text-ink group-hover:text-cyber-cyan transition-colors">
              DIGITAL GARDEN
            </span>
            <span className="font-mono text-[9px] tracking-[0.2em] text-muted hidden sm:block">
              KNOWLEDGE OS // NODE 0x7F
            </span>
          </div>
        </Link>

        {/* Center: 6 Core Routes */}
        <nav className="hidden xl:flex items-center gap-1 rounded-xl border border-[var(--card-border)] bg-[rgb(var(--surface-rgb)/0.55)] p-1">
          {NAV_ITEMS.map((item) => {
            const active = isRouteActive(item.href);
            return (
              <Link
                key={item.id}
                href={item.href}
                className={cn(
                  'relative flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all',
                  active
                    ? 'bg-cyber-cyan/14 text-cyber-cyan border border-cyber-cyan/35 shadow-[0_0_14px_-4px_var(--accent-cyan-glow)]'
                    : 'text-muted hover:text-ink hover:bg-surface/60 border border-transparent'
                )}
              >
                <span className="font-mono text-[10px] opacity-75">{item.code} //</span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right: Cmd+K Search + Appearance Studio + System Status + Mobile Menu */}
        <div className="flex items-center gap-2">
          {/* Cmd + K Trigger */}
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            className="flex items-center gap-2 rounded-xl border border-[var(--card-border)] bg-surface/60 px-3 py-1.5 text-xs text-muted hover:border-cyber-cyan/50 hover:text-cyber-cyan transition-all"
            aria-label="打开全局搜索"
          >
            <Search className="h-3.5 w-3.5 text-cyber-cyan" />
            <span className="hidden sm:inline font-mono text-[11px]">检索</span>
            <kbd className="hidden md:inline-flex items-center rounded border border-[var(--card-border)] bg-surface/80 px-1.5 py-0.5 font-mono text-[10px] text-muted">
              ⌘K
            </kbd>
          </button>

          {/* Appearance Studio Trigger */}
          <button
            type="button"
            onClick={() => setStudioOpen(true)}
            className="flex items-center gap-1.5 rounded-xl border border-[var(--card-border)] bg-surface/60 px-2.5 py-1.5 text-xs text-muted hover:border-cyber-purple/50 hover:text-cyber-purple transition-all"
            title="外观控制中心（主题 / 壁纸 / 毛玻璃）"
            aria-label="打开外观控制中心"
          >
            <Palette className="h-4 w-4" />
            <span className="hidden md:inline font-mono text-[11px]">外观</span>
          </button>

          {/* Online System Indicator */}
          <div
            className="hidden sm:flex items-center gap-1.5 rounded-xl border border-cyber-emerald/25 bg-cyber-emerald/10 px-2.5 py-1.5 font-mono text-[10px] text-cyber-emerald"
            title="System Operational"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-cyber-emerald animate-pulse" />
            <span>ONLINE</span>
          </div>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex xl:hidden h-9 w-9 items-center justify-center rounded-xl border border-[var(--card-border)] bg-surface/60 text-muted hover:border-cyber-cyan/50 hover:text-cyber-cyan transition-colors"
            aria-label="切换导航菜单"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="xl:hidden overflow-hidden border-t border-[var(--card-border)] bg-[var(--surface-elevated)] backdrop-blur-xl"
          >
            <div className="mx-auto max-w-[1440px] grid grid-cols-2 sm:grid-cols-3 gap-2 p-4">
              {NAV_ITEMS.map((item) => {
                const active = isRouteActive(item.href);
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'flex items-center justify-between rounded-xl border px-3 py-2.5 text-xs font-medium transition-all',
                      active
                        ? 'border-cyber-cyan/45 bg-cyber-cyan/12 text-cyber-cyan'
                        : 'border-[var(--card-border)] bg-surface/40 text-ink hover:border-cyber-cyan/35'
                    )}
                  >
                    <span>
                      <span className="font-mono text-[10px] text-cyber-cyan mr-1.5">{item.code}</span>
                      {item.label}
                    </span>
                    <span className="font-mono text-[9px] text-muted">{item.en}</span>
                  </Link>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
