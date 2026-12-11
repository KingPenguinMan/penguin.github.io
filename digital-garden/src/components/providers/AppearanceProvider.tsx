'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { ThemeProvider } from 'next-themes';
import {
  AppearanceSettings,
  DEFAULT_APPEARANCE,
  PRESET_WALLPAPERS,
  clearUploadedWallpaper,
  loadAppearanceSettings,
  loadUploadedWallpaper,
  saveAppearanceSettings,
  saveUploadedWallpaper,
} from '@/lib/appearance-db';

interface AppearanceContextValue {
  settings: AppearanceSettings;
  activeBgSrc: string | null;
  hasUploadedBlob: boolean;
  studioOpen: boolean;
  setStudioOpen: (open: boolean) => void;
  commandOpen: boolean;
  setCommandOpen: React.Dispatch<React.SetStateAction<boolean>>;
  updateSettings: (patch: Partial<AppearanceSettings>) => void;
  uploadBackgroundFile: (file: File) => Promise<void>;
  applyBackgroundUrl: (url: string) => void;
  selectPreset: (presetId: string) => void;
  resetToDefaultGrid: () => Promise<void>;
}

const AppearanceContext = createContext<AppearanceContextValue | null>(null);

function AppearanceEngine({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<AppearanceSettings>(DEFAULT_APPEARANCE);
  const [uploadedObjectUrl, setUploadedObjectUrl] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [studioOpen, setStudioOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const objectUrlRef = useRef<string | null>(null);

  // Hydrate persisted settings + IndexedDB uploaded wallpaper
  useEffect(() => {
    const saved = loadAppearanceSettings();
    setSettings(saved);

    let cancelled = false;
    loadUploadedWallpaper().then((blob) => {
      if (cancelled) return;
      if (blob) {
        const url = URL.createObjectURL(blob);
        objectUrlRef.current = url;
        setUploadedObjectUrl(url);
      }
      setHydrated(true);
    });

    return () => {
      cancelled = true;
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
    };
  }, []);

  // Bind --card-opacity dynamically to :root & persist settings
  useEffect(() => {
    const ratio = Math.min(0.95, Math.max(0.45, settings.cardOpacity / 100));
    document.documentElement.style.setProperty('--card-opacity', ratio.toFixed(2));
    if (hydrated) {
      saveAppearanceSettings(settings);
    }
  }, [settings, hydrated]);

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const updateSettings = useCallback((patch: Partial<AppearanceSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const uploadBackgroundFile = useCallback(async (file: File) => {
    await saveUploadedWallpaper(file);
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
    }
    const nextUrl = URL.createObjectURL(file);
    objectUrlRef.current = nextUrl;
    setUploadedObjectUrl(nextUrl);
    setSettings((prev) => ({
      ...prev,
      bgType: 'upload',
      bgOpacity: prev.bgOpacity === 0 ? 55 : prev.bgOpacity,
    }));
  }, []);

  const applyBackgroundUrl = useCallback((url: string) => {
    const trimmed = url.trim();
    if (!trimmed) return;
    setSettings((prev) => ({
      ...prev,
      bgType: 'url',
      bgUrl: trimmed,
      bgOpacity: prev.bgOpacity === 0 ? 55 : prev.bgOpacity,
    }));
  }, []);

  const selectPreset = useCallback((presetId: string) => {
    setSettings((prev) => ({
      ...prev,
      bgType: 'preset',
      bgPresetId: presetId,
      bgOpacity: prev.bgOpacity === 0 ? 60 : prev.bgOpacity,
    }));
  }, []);

  const resetToDefaultGrid = useCallback(async () => {
    await clearUploadedWallpaper();
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }
    setUploadedObjectUrl(null);
    setSettings(DEFAULT_APPEARANCE);
  }, []);

  const activeBgSrc = useMemo(() => {
    if (settings.bgType === 'none') return null;
    if (settings.bgType === 'upload') return uploadedObjectUrl;
    if (settings.bgType === 'url') return settings.bgUrl || null;
    if (settings.bgType === 'preset') {
      const found = PRESET_WALLPAPERS.find((p) => p.id === settings.bgPresetId);
      return found ? found.svgDataUri : PRESET_WALLPAPERS[0].svgDataUri;
    }
    return null;
  }, [settings.bgType, settings.bgPresetId, settings.bgUrl, uploadedObjectUrl]);

  const value = useMemo<AppearanceContextValue>(
    () => ({
      settings,
      activeBgSrc,
      hasUploadedBlob: Boolean(uploadedObjectUrl),
      studioOpen,
      setStudioOpen,
      commandOpen,
      setCommandOpen,
      updateSettings,
      uploadBackgroundFile,
      applyBackgroundUrl,
      selectPreset,
      resetToDefaultGrid,
    }),
    [
      settings,
      activeBgSrc,
      uploadedObjectUrl,
      studioOpen,
      commandOpen,
      updateSettings,
      uploadBackgroundFile,
      applyBackgroundUrl,
      selectPreset,
      resetToDefaultGrid,
    ]
  );

  return (
    <AppearanceContext.Provider value={value}>
      {/* Layer 0 (Fixed): Base theme solid + subtle engineering dot/grid */}
      <div className="garden-layer-base fixed inset-0 z-0 pointer-events-none" aria-hidden="true" />

      {/* Layer 1 (Fixed): Custom user wallpaper with live opacity & blur */}
      {activeBgSrc && (
        <div
          className="fixed inset-0 z-[1] pointer-events-none overflow-hidden transition-opacity duration-300"
          style={{ opacity: settings.bgOpacity / 100 }}
          aria-hidden="true"
        >
          <img
            src={activeBgSrc}
            alt=""
            className="h-full w-full object-cover scale-105 transition-[filter] duration-200"
            style={{ filter: `blur(${settings.bgBlur}px)` }}
          />
        </div>
      )}

      {/* Layer 2 (Fixed): Adaptive scrim ensuring legibility on any wallpaper */}
      {activeBgSrc && (
        <div
          className="fixed inset-0 z-[2] pointer-events-none transition-colors duration-300"
          style={{ backgroundColor: 'var(--scrim-bg)' }}
          aria-hidden="true"
        />
      )}

      {/* Layer 3 (Relative): Foreground application & glassmorphic cards */}
      <div className="relative z-10 min-h-screen flex flex-col">{children}</div>
    </AppearanceContext.Provider>
  );
}

export function AppearanceProvider({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange={false}>
      <AppearanceEngine>{children}</AppearanceEngine>
    </ThemeProvider>
  );
}

export function useAppearance() {
  const ctx = useContext(AppearanceContext);
  if (!ctx) {
    throw new Error('useAppearance must be used inside AppearanceProvider');
  }
  return ctx;
}
