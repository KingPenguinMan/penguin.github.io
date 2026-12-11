export type BgSourceType = 'none' | 'preset' | 'url' | 'upload';

export interface AppearanceSettings {
  bgType: BgSourceType;
  bgPresetId: string;
  bgUrl: string;
  bgOpacity: number;   // 0 - 100
  bgBlur: number;      // 0 - 24 (px)
  cardOpacity: number; // 45 - 95 (%)
}

export const DEFAULT_APPEARANCE: AppearanceSettings = {
  bgType: 'none',
  bgPresetId: 'cyber-nebula',
  bgUrl: '',
  bgOpacity: 45,
  bgBlur: 6,
  cardOpacity: 85,
};

export interface PresetWallpaper {
  id: string;
  name: string;
  subtitle: string;
  previewGradient: string;
  svgDataUri: string;
}

const makeSvgUri = (svg: string) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`;

export const PRESET_WALLPAPERS: PresetWallpaper[] = [
  {
    id: 'cyber-nebula',
    name: '深空量子星云',
    subtitle: 'Cyber Nebula',
    previewGradient: 'linear-gradient(135deg, #061322 0%, #0b2447 45%, #2b1349 100%)',
    svgDataUri: makeSvgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="g1" cx="22%" cy="25%" r="55%">
            <stop offset="0%" stop-color="#00F0FF" stop-opacity="0.45"/>
            <stop offset="55%" stop-color="#0EA5E9" stop-opacity="0.14"/>
            <stop offset="100%" stop-color="#090D12" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="g2" cx="78%" cy="72%" r="58%">
            <stop offset="0%" stop-color="#A855F7" stop-opacity="0.48"/>
            <stop offset="50%" stop-color="#6366F1" stop-opacity="0.15"/>
            <stop offset="100%" stop-color="#090D12" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="g3" cx="55%" cy="15%" r="40%">
            <stop offset="0%" stop-color="#10B981" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="#090D12" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="1600" height="900" fill="#070B12"/>
        <rect width="1600" height="900" fill="url(#g1)"/>
        <rect width="1600" height="900" fill="url(#g2)"/>
        <rect width="1600" height="900" fill="url(#g3)"/>
        <g stroke="#38BDF8" stroke-opacity="0.12" fill="none">
          <circle cx="800" cy="450" r="240"/>
          <circle cx="800" cy="450" r="390" stroke-dasharray="10 14"/>
          <circle cx="800" cy="450" r="560" stroke-opacity="0.07"/>
          <path d="M0 450 H1600 M800 0 V900" stroke-opacity="0.06"/>
        </g>
        <g fill="#E2E8F0" fill-opacity="0.55">
          <circle cx="210" cy="180" r="1.8"/><circle cx="430" cy="110" r="1.4"/>
          <circle cx="1180" cy="210" r="2"/><circle cx="1390" cy="390" r="1.5"/>
          <circle cx="310" cy="690" r="1.7"/><circle cx="1040" cy="760" r="1.8"/>
          <circle cx="670" cy="280" r="1.2"/><circle cx="920" cy="590" r="1.4"/>
        </g>
      </svg>
    `),
  },
  {
    id: 'orbital-blueprint',
    name: '轨道几何蓝图',
    subtitle: 'Orbital Blueprint',
    previewGradient: 'linear-gradient(135deg, #07131e 0%, #0c2c44 50%, #091826 100%)',
    svgDataUri: makeSvgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#38BDF8" stroke-opacity="0.14" stroke-width="1"/>
          </pattern>
          <linearGradient id="horizon" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#00F0FF" stop-opacity="0.28"/>
            <stop offset="50%" stop-color="#090D12" stop-opacity="0"/>
            <stop offset="100%" stop-color="#10B981" stop-opacity="0.24"/>
          </linearGradient>
        </defs>
        <rect width="1600" height="900" fill="#060B11"/>
        <rect width="1600" height="900" fill="url(#grid)"/>
        <rect width="1600" height="900" fill="url(#horizon)"/>
        <g stroke="#00F0FF" stroke-opacity="0.22" fill="none" stroke-width="1.2">
          <polygon points="800,140 1120,320 1120,580 800,760 480,580 480,320"/>
          <polygon points="800,220 1040,360 1040,540 800,680 560,540 560,360" stroke-opacity="0.15"/>
          <line x1="0" y1="780" x2="1600" y2="120" stroke-opacity="0.1"/>
        </g>
      </svg>
    `),
  },
  {
    id: 'aurora-matrix',
    name: '极光脉冲矩阵',
    subtitle: 'Aurora Pulse',
    previewGradient: 'linear-gradient(135deg, #07191a 0%, #0f293c 48%, #26143b 100%)',
    svgDataUri: makeSvgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="wave1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#10B981" stop-opacity="0.45"/>
            <stop offset="50%" stop-color="#00F0FF" stop-opacity="0.4"/>
            <stop offset="100%" stop-color="#A855F7" stop-opacity="0.45"/>
          </linearGradient>
          <filter id="blur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="48"/>
          </filter>
        </defs>
        <rect width="1600" height="900" fill="#060A10"/>
        <path d="M-100 540 C 320 260, 680 720, 1140 340 C 1360 160, 1520 360, 1720 240 L 1720 960 L -100 960 Z"
              fill="url(#wave1)" filter="url(#blur)" opacity="0.62"/>
        <path d="M-100 320 C 380 480, 740 120, 1220 480 C 1420 620, 1560 460, 1720 520"
              fill="none" stroke="#00F0FF" stroke-opacity="0.28" stroke-width="2"/>
        <path d="M-100 370 C 380 530, 740 170, 1220 530 C 1420 670, 1560 510, 1720 570"
              fill="none" stroke="#A855F7" stroke-opacity="0.22" stroke-width="1.5"/>
      </svg>
    `),
  },
];

const SETTINGS_STORAGE_KEY = 'digital-garden:appearance:v1';
const IDB_NAME = 'digital-garden-appearance-db';
const IDB_STORE = 'wallpapers';
const IDB_KEY = 'custom-bg-blob';

export function loadAppearanceSettings(): AppearanceSettings {
  if (typeof window === 'undefined') return DEFAULT_APPEARANCE;
  try {
    const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return DEFAULT_APPEARANCE;
    const parsed = JSON.parse(raw) as Partial<AppearanceSettings>;
    return {
      ...DEFAULT_APPEARANCE,
      ...parsed,
    };
  } catch {
    return DEFAULT_APPEARANCE;
  }
}

export function saveAppearanceSettings(settings: AppearanceSettings): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage quota / private mode errors
  }
}

function openWallpaperDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = window.indexedDB.open(IDB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveUploadedWallpaper(blob: Blob): Promise<void> {
  const db = await openWallpaperDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, 'readwrite');
    tx.objectStore(IDB_STORE).put(blob, IDB_KEY);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error);
    };
  });
}

export async function loadUploadedWallpaper(): Promise<Blob | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) return null;
  try {
    const db = await openWallpaperDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(IDB_KEY);
      req.onsuccess = () => {
        db.close();
        resolve(req.result instanceof Blob ? req.result : null);
      };
      req.onerror = () => {
        db.close();
        reject(req.error);
      };
    });
  } catch {
    return null;
  }
}

export async function clearUploadedWallpaper(): Promise<void> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) return;
  try {
    const db = await openWallpaperDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).delete(IDB_KEY);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error);
      };
    });
  } catch {
    // Ignore errors
  }
}
