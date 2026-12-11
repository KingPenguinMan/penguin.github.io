import { AboutDossier } from '@/components/about/AboutDossier';
import {
  getAllRealPosts,
  getRealAboutContent,
  getRealCategoryRadar,
  getRealGardenStats,
} from '@/lib/posts';

export default function AboutPage() {
  const posts = getAllRealPosts();
  const categoryRadar = getRealCategoryRadar();
  const about = getRealAboutContent();
  const stats = getRealGardenStats();

  return (
    <AboutDossier
      posts={posts}
      categoryRadar={categoryRadar}
      aboutHtml={about.html}
      stats={stats}
    />
  );
}
