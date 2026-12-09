import type { CategoriaId } from './categoria';

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  category: CategoriaId;
  tags: string[];
  readingMinutes: number;
};

export type Post = PostMeta & { content: string };

/** Artigo com o texto simples, usado pela busca no navegador. */
export type PostParaBusca = PostMeta & { texto: string };

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Só letras minúsculas, números e hífens (o nome do arquivo vira o endereço). */
export function slugValido(slug: string): boolean {
  return SLUG.test(slug);
}

export function tempoDeLeitura(conteudo: string): number {
  const palavras = conteudo.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(palavras / 200));
}

/** Mais novos primeiro; empate resolvido pelo slug, para a ordem ser sempre a mesma. */
export function ordenarMaisRecentes<T extends { date: string; slug: string }>(posts: T[]): T[] {
  return [...posts].sort((a, b) =>
    a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug),
  );
}

export function semConteudo({ content: _conteudo, ...meta }: Post): PostMeta {
  return meta;
}

/** Texto simples do artigo, para a busca por conteúdo. */
export function textoParaBusca(markdown: string): string {
  return markdown
    .replace(/```\w*/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_`[\]()!|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 6000);
}

export function paraBusca({ content, ...meta }: Post): PostParaBusca {
  return { ...meta, texto: textoParaBusca(content) };
}
