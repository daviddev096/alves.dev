'use client';

import { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { agruparPorMes, filtrarPosts } from '@/domain/busca';
import { CATEGORIAS, CATEGORIA_IDS, ehCategoria, type CategoriaId } from '@/domain/categoria';
import type { PostParaBusca } from '@/domain/post';
import { mesAno } from '@/presentation/format';
import { PostRow } from '@/presentation/components/posts/PostRow';
import { SearchIcon } from '@/presentation/components/ui/Icons';

export function PostExplorer({ posts }: { posts: PostParaBusca[] }) {
  const params = useSearchParams();
  const inicial = params.get('tema');
  const [categoria, setCategoria] = useState<CategoriaId | 'todos'>(
    ehCategoria(inicial) ? inicial : 'todos',
  );
  const [busca, setBusca] = useState('');

  const filtrados = useMemo(
    () => filtrarPosts(posts, { categoria, termo: busca }),
    [posts, categoria, busca],
  );
  const grupos = useMemo(() => agruparPorMes(filtrados), [filtrados]);

  if (posts.length === 0) {
    return (
      <p className="py-10 text-lg leading-relaxed text-body">
        Os primeiros artigos estão a caminho. Volte em breve!
      </p>
    );
  }

  return (
    <div>
      <label className="flex min-h-[52px] items-center gap-2.5 border-b border-field text-mut">
        <SearchIcon />
        <span className="sr-only">Buscar artigos</span>
        <input
          type="search"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Buscar por título, assunto ou texto"
          className="min-w-0 flex-1 bg-transparent text-base text-fg outline-none placeholder:text-mut"
        />
      </label>

      <div className="flex flex-wrap gap-x-5 gap-y-1 pb-2 pt-3" role="group" aria-label="Filtrar por tema">
        {(['todos', ...CATEGORIA_IDS] as const).map((id) => {
          const ativo = categoria === id;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={ativo}
              onClick={() => setCategoria(id)}
              className={`inline-flex min-h-11 cursor-pointer items-center border-b-2 font-mono text-[13px] transition-colors ${
                ativo ? 'border-acc text-fg' : 'border-transparent text-mut hover:text-acc'
              }`}
            >
              {id === 'todos' ? 'todos' : CATEGORIAS[id].label.toLowerCase()}
            </button>
          );
        })}
      </div>

      <p className="py-2 font-mono text-xs text-mut" role="status" aria-live="polite">
        {filtrados.length} {filtrados.length === 1 ? 'artigo encontrado' : 'artigos encontrados'} (de{' '}
        {posts.length})
      </p>

      {grupos.length === 0 ? (
        <p className="py-10 text-body">Nada encontrado. Tente outra palavra ou escolha &quot;todos&quot;.</p>
      ) : (
        grupos.map((grupo) => (
          <section key={grupo.chave} aria-label={mesAno(grupo.chave)}>
            <h3 className="flex items-center gap-3 pb-1 pt-8 font-display text-[15px] font-bold capitalize text-mut after:h-px after:flex-1 after:bg-line">
              {mesAno(grupo.chave)} ({grupo.itens.length})
            </h3>
            {grupo.itens.map((p) => (
              <PostRow key={p.slug} post={p} />
            ))}
          </section>
        ))
      )}
    </div>
  );
}
