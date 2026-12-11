'use client';

import React, { useRef, useState } from 'react';
import { useTheme } from 'next-themes';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Image as ImageIcon,
  Link2,
  Monitor,
  Moon,
  Palette,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Upload,
  X,
} from 'lucide-react';
import { useAppearance } from '@/components/providers/AppearanceProvider';
import { PRESET_WALLPAPERS } from '@/lib/appearance-db';
import { cn } from '@/lib/utils';

export function AppearanceStudio() {
  const { theme, setTheme } = useTheme();
  const {
    settings,
    hasUploadedBlob,
    studioOpen,
    setStudioOpen,
    updateSettings,
    uploadBackgroundFile,
    applyBackgroundUrl,
    selectPreset,
    resetToDefaultGrid,
  } = useAppearance();

  const [bgTab, setBgTab] = useState<'preset' | 'upload' | 'url'>('preset');
  const [urlDraft, setUrlDraft] = useState(settings.bgUrl || '');
  const [dragActive, setDragActive] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file?: File) => {
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setUploadStatus('仅支持 JPG / PNG / WebP 格式图片');
      return;
    }
    try {
      await uploadBackgroundFile(file);
      setUploadStatus(`已存入 IndexedDB：${file.name}`);
    } catch {
      setUploadStatus('保存失败，请检查浏览器存储权限');
    }
  };

  return (
    <AnimatePresence>
      {studioOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-label="外观控制中心">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setStudioOpen(false)}
            className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
          />

          {/* Slide-over Studio Panel */}
          <motion.aside
            initial={{ x: '100%', opacity: 0.7 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0.7 }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="relative z-10 w-full max-w-[380px] h-full overflow-y-auto border-l border-[var(--card-border)] bg-[var(--surface-elevated)] backdrop-blur-xl shadow-2xl p-5 flex flex-col gap-6"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[var(--card-border)] pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyber-cyan/30 bg-cyber-cyan/10 text-cyber-cyan">
                  <Palette className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold tracking-wide text-ink">外观控制中心</h2>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
                    APPEARANCE STUDIO // LOCAL PERSIST
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setStudioOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--card-border)] text-muted hover:border-cyber-cyan/50 hover:text-cyber-cyan transition-colors"
                aria-label="关闭外观设置"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Section 1: Theme Mode Switcher */}
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  01 // 主题模式 (THEME)
                </span>
                <span className="font-mono text-[10px] text-cyber-cyan">
                  {theme === 'light' ? '极简实验室' : theme === 'dark' ? '暗夜终端' : '跟随系统'}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'dark', label: '深色', sub: '暗夜终端', icon: Moon },
                  { id: 'light', label: '浅色', sub: '极简实验室', icon: Sun },
                  { id: 'system', label: '系统', sub: '自动适配', icon: Monitor },
                ].map((opt) => {
                  const Icon = opt.icon;
                  const active = theme === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setTheme(opt.id)}
                      className={cn(
                        'flex flex-col items-center gap-1 rounded-xl border px-2 py-2.5 text-center transition-all',
                        active
                          ? 'border-cyber-cyan bg-cyber-cyan/12 text-cyber-cyan shadow-cyber-glow'
                          : 'border-[var(--card-border)] bg-surface/40 text-muted hover:border-cyber-cyan/40 hover:text-ink'
                      )}
                    >
                      <Icon className="h-4 w-4" />
                      <span className="text-xs font-medium">{opt.label}</span>
                      <span className="text-[10px] opacity-75">{opt.sub}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Section 2: Custom Background Source */}
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  02 // 背景壁纸引擎 (WALLPAPER)
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setUrlDraft('');
                    setUploadStatus(null);
                    resetToDefaultGrid();
                  }}
                  className="inline-flex items-center gap-1 font-mono text-[10px] text-muted hover:text-cyber-cyan transition-colors"
                >
                  <RotateCcw className="h-3 w-3" />
                  恢复默认网格
                </button>
              </div>

              {/* Source Tabs */}
              <div className="grid grid-cols-3 rounded-lg border border-[var(--card-border)] p-1 bg-surface/40 font-mono text-[11px]">
                {[
                  { id: 'preset', label: '预设壁纸', icon: Sparkles },
                  { id: 'upload', label: '本地上传', icon: Upload },
                  { id: 'url', label: '在线链接', icon: Link2 },
                ].map((t) => {
                  const Icon = t.icon;
                  const active = bgTab === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setBgTab(t.id as 'preset' | 'upload' | 'url')}
                      className={cn(
                        'flex items-center justify-center gap-1.5 rounded-md py-1.5 transition-all',
                        active
                          ? 'bg-cyber-cyan/15 text-cyber-cyan font-semibold'
                          : 'text-muted hover:text-ink'
                      )}
                    >
                      <Icon className="h-3 w-3" />
                      <span>{t.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Tab Content: Presets */}
              {bgTab === 'preset' && (
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => updateSettings({ bgType: 'none' })}
                    className={cn(
                      'group relative overflow-hidden rounded-xl border p-2.5 text-left transition-all',
                      settings.bgType === 'none'
                        ? 'border-cyber-cyan ring-1 ring-cyber-cyan/40'
                        : 'border-[var(--card-border)] hover:border-cyber-cyan/40'
                    )}
                  >
                    <div className="h-14 w-full rounded-lg border border-dashed border-[var(--card-border)] garden-layer-base mb-2 flex items-center justify-center">
                      <span className="font-mono text-[10px] text-muted">GRID DEFAULT</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-medium text-ink">默认纯色网格</p>
                        <p className="font-mono text-[10px] text-muted">Pure Blueprint</p>
                      </div>
                      {settings.bgType === 'none' && <Check className="h-3.5 w-3.5 text-cyber-cyan" />}
                    </div>
                  </button>

                  {PRESET_WALLPAPERS.map((preset) => {
                    const active = settings.bgType === 'preset' && settings.bgPresetId === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => selectPreset(preset.id)}
                        className={cn(
                          'group relative overflow-hidden rounded-xl border p-2.5 text-left transition-all',
                          active
                            ? 'border-cyber-cyan ring-1 ring-cyber-cyan/40'
                            : 'border-[var(--card-border)] hover:border-cyber-cyan/40'
                        )}
                      >
                        <div
                          className="h-14 w-full rounded-lg mb-2 bg-cover bg-center border border-white/10"
                          style={{ backgroundImage: `url("${preset.svgDataUri}")` }}
                        />
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-xs font-medium text-ink">{preset.name}</p>
                            <p className="font-mono text-[10px] text-muted">{preset.subtitle}</p>
                          </div>
                          {active && <Check className="h-3.5 w-3.5 text-cyber-cyan" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Tab Content: Local Upload -> IndexedDB */}
              {bgTab === 'upload' && (
                <div className="space-y-2.5">
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragActive(true);
                    }}
                    onDragLeave={() => setDragActive(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setDragActive(false);
                      handleFile(e.dataTransfer.files?.[0]);
                    }}
                    onClick={() => fileInputRef.current?.click()}
                    className={cn(
                      'cursor-pointer rounded-xl border-2 border-dashed p-5 text-center transition-all',
                      dragActive
                        ? 'border-cyber-cyan bg-cyber-cyan/10'
                        : 'border-[var(--card-border)] hover:border-cyber-cyan/50 bg-surface/30'
                    )}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="hidden"
                      onChange={(e) => handleFile(e.target.files?.[0])}
                    />
                    <ImageIcon className="mx-auto h-6 w-6 text-cyber-cyan mb-2" />
                    <p className="text-xs font-medium text-ink">点击选择或拖拽高清壁纸到此处</p>
                    <p className="font-mono text-[10px] text-muted mt-1">
                      支持 JPG / PNG / WebP · 自动存入 IndexedDB
                    </p>
                  </div>

                  {hasUploadedBlob && settings.bgType !== 'upload' && (
                    <button
                      type="button"
                      onClick={() => updateSettings({ bgType: 'upload' })}
                      className="w-full rounded-lg border border-cyber-cyan/40 bg-cyber-cyan/10 py-1.5 font-mono text-xs text-cyber-cyan hover:bg-cyber-cyan/20 transition-colors"
                    >
                      启用已保存的本地壁纸
                    </button>
                  )}

                  {uploadStatus && (
                    <p className="font-mono text-[11px] text-cyber-emerald truncate">{uploadStatus}</p>
                  )}
                </div>
              )}

              {/* Tab Content: Online URL */}
              {bgTab === 'url' && (
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={urlDraft}
                      onChange={(e) => setUrlDraft(e.target.value)}
                      placeholder="https://example.com/wallpaper.jpg"
                      className="flex-1 rounded-lg border border-[var(--card-border)] bg-surface/50 px-3 py-2 font-mono text-xs text-ink placeholder:text-muted/60 focus:border-cyber-cyan focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => applyBackgroundUrl(urlDraft)}
                      className="rounded-lg border border-cyber-cyan/50 bg-cyber-cyan/15 px-3 py-2 font-mono text-xs font-semibold text-cyber-cyan hover:bg-cyber-cyan/25 transition-colors"
                    >
                      应用
                    </button>
                  </div>
                  <p className="font-mono text-[10px] text-muted">
                    输入可公开访问的图片直链，自动持久化至 localStorage
                  </p>
                </div>
              )}
            </section>

            {/* Section 3: Real-time Visual Sliders */}
            <section className="space-y-4 rounded-xl border border-[var(--card-border)] bg-surface/40 p-4">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-3.5 w-3.5 text-cyber-cyan" />
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  03 // 视觉材质调节 (REALTIME)
                </span>
              </div>

              {/* Background Opacity */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-ink">背景图透明度</span>
                  <span className="font-mono text-cyber-cyan">{settings.bgOpacity}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={settings.bgOpacity}
                  onChange={(e) => updateSettings({ bgOpacity: Number(e.target.value) })}
                  className="cyber-range"
                />
              </div>

              {/* Background Blur */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-ink">背景模糊度</span>
                  <span className="font-mono text-cyber-cyan">{settings.bgBlur}px</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={24}
                  value={settings.bgBlur}
                  onChange={(e) => updateSettings({ bgBlur: Number(e.target.value) })}
                  className="cyber-range"
                />
              </div>

              {/* Card Glass Opacity */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-ink">卡片毛玻璃透明度</span>
                  <span className="font-mono text-cyber-cyan">{settings.cardOpacity}%</span>
                </div>
                <input
                  type="range"
                  min={45}
                  max={95}
                  value={settings.cardOpacity}
                  onChange={(e) => updateSettings({ cardOpacity: Number(e.target.value) })}
                  className="cyber-range"
                />
                <p className="font-mono text-[10px] text-muted">
                  动态绑定 --card-opacity，确保壁纸高亮时文字依然清晰锐利
                </p>
              </div>
            </section>

            {/* Footer Note */}
            <div className="mt-auto rounded-lg border border-[var(--card-border)] bg-surface/30 px-3 py-2.5 font-mono text-[10px] text-muted leading-relaxed">
              <span className="text-cyber-emerald">●</span> 所有主题、壁纸 Blob 与滑块参数均保存在本地浏览器（IndexedDB + localStorage），刷新后自动生效。
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
