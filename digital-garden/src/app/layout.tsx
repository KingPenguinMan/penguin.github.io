import type { Metadata } from 'next';
import Script from 'next/script';
import { Inter, JetBrains_Mono, Noto_Sans_SC } from 'next/font/google';
import './globals.css';
import { AppearanceProvider } from '@/components/providers/AppearanceProvider';
import { Navbar } from '@/components/layout/Navbar';
import { AppearanceStudio } from '@/components/layout/AppearanceStudio';
import { CommandPalette } from '@/components/layout/CommandPalette';
import { getAllRealPosts, getRealTagsWithCounts } from '@/lib/posts';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const notoSansSc = Noto_Sans_SC({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-sans-sc',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'PenguinMan // DIGITAL GARDEN',
  description: 'KingPenguinMan 的个人数字花园，记录技术学习、网络安全笔记、逆向排障与生活思考。',
  icons: {
    icon: 'https://fastly.jsdelivr.net/gh/KingPenguinMan/image-bed/img/%E7%BD%91%E7%AB%99logo.png',
    apple: 'https://fastly.jsdelivr.net/gh/KingPenguinMan/image-bed/img/%E7%BD%91%E7%AB%99logo.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const posts = getAllRealPosts();
  const tags = getRealTagsWithCounts();

  return (
    <html
      lang="zh-CN"
      suppressHydrationWarning
      className={`${inter.variable} ${notoSansSc.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased">
        <Script
          src="https://cloud.umami.is/script.js"
          data-website-id="3a7581ad-9ac5-4ab1-b841-5d2a6fca13f1"
          data-domains="128374.xyz"
          strategy="afterInteractive"
        />
        <AppearanceProvider>
          <Navbar />
          <main className="flex-1 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 py-6">
            {children}
          </main>
          <footer className="mt-auto border-t border-[var(--card-border)] py-5">
            <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[11px] text-muted">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-cyber-emerald" />
                <span>KingPenguinMan // EXCALIBUR</span>
                <span className="opacity-40">|</span>
                <span>SINCE 2026 · 128374.XYZ</span>
              </div>
              <div className="flex items-center gap-3">
                <span>SECURE CONNECTION ESTABLISHED</span>
                <span className="opacity-40">•</span>
                <span>DIGITAL GARDEN v3.2</span>
              </div>
            </div>
          </footer>
          <AppearanceStudio />
          <CommandPalette posts={posts} tags={tags} />
        </AppearanceProvider>
      </body>
    </html>
  );
}
