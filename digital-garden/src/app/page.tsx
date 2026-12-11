import { HomeDashboard } from '@/components/home/HomeDashboard';
import {
  getAllRealPosts,
  getRealCategoriesWithCounts,
  getRealDownloads,
  getRealGardenStats,
  getRealGrowthHeatmap,
  getRealTagsWithCounts,
} from '@/lib/posts';

export default function HomePage() {
  const posts = getAllRealPosts();
  const tags = getRealTagsWithCounts();
  const categories = getRealCategoriesWithCounts();
  const downloads = getRealDownloads();
  const heatmap = getRealGrowthHeatmap();
  const stats = getRealGardenStats();

  return (
    <HomeDashboard
      posts={posts}
      tags={tags}
      categories={categories}
      downloads={downloads}
      heatmap={heatmap}
      stats={stats}
    />
  );
}
