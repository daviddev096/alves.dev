import type { Post } from '@/domain/post';

/** Porta: de onde vêm os artigos. Hoje são arquivos .mdx; amanhã poderia ser outra fonte. */
export interface PostRepository {
  listar(): Promise<Post[]>;
  buscarPorSlug(slug: string): Promise<Post | null>;
}
