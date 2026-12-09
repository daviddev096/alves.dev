import { ordenarMaisRecentes, paraBusca, semConteudo } from '@/domain/post';
import type { Post, PostMeta, PostParaBusca } from '@/domain/post';
import { slugValido } from '@/domain/post';
import type { PostRepository } from '../ports/post-repository';

export function criarPostService(repositorio: PostRepository) {
  async function todos(): Promise<Post[]> {
    return ordenarMaisRecentes(await repositorio.listar());
  }

  return {
    /** Lista de artigos (mais novos primeiro), sem o texto. */
    async listar(): Promise<PostMeta[]> {
      return (await todos()).map(semConteudo);
    },

    /** Os artigos mais novos, para a página inicial. */
    async recentes(quantidade: number): Promise<PostMeta[]> {
      return (await todos()).slice(0, quantidade).map(semConteudo);
    },

    /** Lista com o texto simples, para a busca da aba Artigos. */
    async listarParaBusca(): Promise<PostParaBusca[]> {
      return (await todos()).map(paraBusca);
    },

    /** Um artigo completo, ou null se não existir. */
    async obter(slug: string): Promise<Post | null> {
      if (!slugValido(slug)) return null;
      return repositorio.buscarPorSlug(slug);
    },
  };
}

export type PostService = ReturnType<typeof criarPostService>;
