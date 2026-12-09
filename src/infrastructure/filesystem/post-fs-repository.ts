import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import type { PostRepository } from '@/application/ports/post-repository';
import { ehCategoria } from '@/domain/categoria';
import { slugValido, tempoDeLeitura } from '@/domain/post';
import type { Post } from '@/domain/post';

function normalizarData(valor: unknown): string {
  if (valor instanceof Date) return valor.toISOString().slice(0, 10);
  return String(valor ?? '').slice(0, 10);
}

function paraPost(slug: string, bruto: string): Post {
  const { data, content } = matter(bruto);
  return {
    slug,
    title: String(data.title ?? slug),
    date: normalizarData(data.date),
    summary: String(data.summary ?? ''),
    category: ehCategoria(data.category) ? data.category : 'java',
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    readingMinutes: tempoDeLeitura(content),
    content,
  };
}

/** Lê os artigos da pasta `content/posts` (um arquivo .mdx por artigo). */
export function criarPostFsRepository(
  pasta: string = path.join(process.cwd(), 'content', 'posts'),
): PostRepository {
  function listarSlugs(): string[] {
    if (!fs.existsSync(pasta)) return [];
    return fs
      .readdirSync(pasta)
      .filter((arquivo) => arquivo.endsWith('.mdx'))
      .map((arquivo) => arquivo.replace(/\.mdx$/, ''))
      .filter(slugValido);
  }

  function ler(slug: string): Post {
    return paraPost(slug, fs.readFileSync(path.join(pasta, `${slug}.mdx`), 'utf8'));
  }

  return {
    async listar() {
      return listarSlugs().map(ler);
    },
    async buscarPorSlug(slug) {
      if (!slugValido(slug)) return null;
      if (!fs.existsSync(path.join(pasta, `${slug}.mdx`))) return null;
      return ler(slug);
    },
  };
}
