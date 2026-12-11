import { ChronoArchive } from '@/components/archive/ChronoArchive';
import {
  getAllRealPosts,
  getRealCategoriesWithCounts,
  getRealDownloads,
  getRealMonthlyArchiveStats,
} from '@/lib/posts';

export default function ArchivePage() {
  const posts = getAllRealPosts();
  const categories = getRealCategoriesWithCounts();
  const monthlyStats = getRealMonthlyArchiveStats();
  const downloads = getRealDownloads();

  return (
    <ChronoArchive
      posts={posts}
      categories={categories}
      monthlyStats={monthlyStats}
      downloads={downloads}
    />
  );
}
