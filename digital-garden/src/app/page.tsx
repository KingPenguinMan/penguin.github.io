import { HomeDashboard } from '@/components/home/HomeDashboard';
import {
  getAllRealPosts,
  getRealGardenStats,
  getRealGrowthHeatmap,
  getRealTagsWithCounts,
} from '@/lib/posts';

export default function HomePage() {
  const posts = getAllRealPosts();
  const tags = getRealTagsWithCounts();
  const heatmap = getRealGrowthHeatmap();
  const stats = getRealGardenStats();

  return <HomeDashboard posts={posts} tags={tags} heatmap={heatmap} stats={stats} />;
}
