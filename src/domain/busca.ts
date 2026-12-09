import { CATEGORIAS, type CategoriaId } from './categoria';
import type { PostParaBusca } from './post';

/** Tira acentos e maiúsculas: "Ordenação" e "ordenacao" são a mesma busca. */
export function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();
}

export function filtrarPosts(
  posts: PostParaBusca[],
  filtro: { categoria: CategoriaId | 'todos'; termo: string },
): PostParaBusca[] {
  const termos = normalizar(filtro.termo).split(/\s+/).filter(Boolean);
  return posts.filter((p) => {
    if (filtro.categoria !== 'todos' && p.category !== filtro.categoria) return false;
    const alvo = normalizar(
      `${p.title} ${p.summary} ${p.tags.join(' ')} ${CATEGORIAS[p.category].label} ${p.texto}`,
    );
    return termos.every((t) => alvo.includes(t));
  });
}

/** Arquivo: agrupa por mês e ano ("2026-12"), mantendo a ordem recebida. */
export function agruparPorMes<T extends { date: string }>(
  posts: T[],
): { chave: string; itens: T[] }[] {
  const mapa = new Map<string, T[]>();
  for (const p of posts) {
    const chave = p.date.slice(0, 7);
    const lista = mapa.get(chave);
    if (lista) lista.push(p);
    else mapa.set(chave, [p]);
  }
  return [...mapa.entries()].map(([chave, itens]) => ({ chave, itens }));
}
