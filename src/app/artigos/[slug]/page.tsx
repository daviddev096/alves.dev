import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SITE } from '@/config/site';
import { CATEGORIAS } from '@/domain/categoria';
import { topicoDoPost } from '@/domain/recado';
import { postService } from '@/infrastructure/container';
import { Recados } from '@/presentation/components/recados/Recados';
import { formatDate } from '@/presentation/format';
import { renderMdx } from '@/presentation/mdx/render';

type Props = { params: Promise<{ slug: string }> };

// só existem as páginas listadas em content/posts; qualquer outro endereço dá 404
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await postService.listar()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await postService.obter(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/artigos/${post.slug}` },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.summary,
      url: `/artigos/${post.slug}`,
      publishedTime: post.date,
      authors: [SITE.author],
      tags: post.tags,
    },
  };
}

export default async function ArtigoPage({ params }: Props) {
  const { slug } = await params;
  const post = await postService.obter(slug);
  if (!post) notFound();

  const conteudo = await renderMdx(post.content);

  const dadosEstruturados = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    author: { '@type': 'Person', name: SITE.author, url: SITE.github },
    mainEntityOfPage: `${SITE.url}/artigos/${post.slug}`,
  };

  return (
    <article className="pb-20 pt-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(dadosEstruturados).replace(/</g, '\\u003c'),
        }}
      />

      <Link
        href="/artigos"
        className="inline-flex min-h-11 items-center font-mono text-[13px] text-mut hover:text-acc"
      >
        ← todos os artigos
      </Link>

      <header className="pb-8 pt-4">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.1em] text-acc">
          {CATEGORIAS[post.category].label}
        </p>
        <h1 className="mb-4 font-display text-[clamp(32px,5.6vw,56px)] font-bold leading-[1.05] tracking-[-0.03em]">
          {post.title}
        </h1>
        <p className="font-mono text-xs text-mut">
          {formatDate(post.date)} · {post.readingMinutes} min de leitura
          {post.tags.length > 0 ? ` · ${post.tags.join(', ')}` : ''}
        </p>
      </header>

      <div className="prose max-w-none">{conteudo}</div>

      <div className="mt-16 border-t border-rule pt-4">
        <h2 className="font-display text-[15px] font-bold tracking-[0.02em]">Comentários</h2>
        <Recados topico={topicoDoPost(post.slug)} titulo="Comentários deste artigo" />
      </div>
    </article>
  );
}
