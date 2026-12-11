import { NotesWorkspace } from '@/components/notes/NotesWorkspace';
import {
  getAllRealPosts,
  getRealKnowledgeGraph,
  getRealTagsWithCounts,
  getRealTaxonomyTree,
} from '@/lib/posts';

export default function NotesPage() {
  const posts = getAllRealPosts();
  const taxonomy = getRealTaxonomyTree();
  const tags = getRealTagsWithCounts();
  const { nodes, edges } = getRealKnowledgeGraph();

  return (
    <NotesWorkspace
      posts={posts}
      taxonomy={taxonomy}
      tags={tags}
      graphNodes={nodes}
      graphEdges={edges}
    />
  );
}
