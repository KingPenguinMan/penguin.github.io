import { notFound } from 'next/navigation';
import { ImmersiveReader } from '@/components/reader/ImmersiveReader';
import { getAllRealPosts, getRealPostBySlug } from '@/lib/posts';

export function generateStaticParams() {
  return getAllRealPosts().map((post) => ({
    slug: post.slug,
  }));
}

export default async function NoteDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getRealPostBySlug(slug);

  if (!article) {
    notFound();
  }

  return <ImmersiveReader article={article} />;
}
