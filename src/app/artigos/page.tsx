import type { Metadata } from 'next';
import { Suspense } from 'react';
import { postService } from '@/infrastructure/container';
import { PostExplorer } from '@/presentation/components/posts/PostExplorer';
import { SectionHead } from '@/presentation/components/ui/SectionHead';

export const metadata: Metadata = {
  title: 'Artigos',
  description: 'Todos os artigos: Java, engenharia e computação, IA, notícias e curiosidades.',
  alternates: { canonical: '/artigos' },
};

export default async function ArtigosPage() {
  const posts = await postService.listarParaBusca();

  return (
    <section className="pb-20 pt-4">
      <h1 className="sr-only">Artigos</h1>
      <SectionHead title="Artigos" aside={`${posts.length} no arquivo`} />
      <Suspense fallback={<p className="py-8 text-mut">Carregando artigos...</p>}>
        <PostExplorer posts={posts} />
      </Suspense>
    </section>
  );
}
