import Link from 'next/link';
import { formatDate } from '@/presentation/format';
import { CATEGORIAS, type CategoriaId } from '@/domain/categoria';

type Props = {
  post: { slug: string; title: string; date: string; summary: string; category: CategoriaId };
};

export function PostRow({ post }: Props) {
  return (
    <Link
      href={`/artigos/${post.slug}`}
      className="group flex flex-wrap gap-x-8 gap-y-1.5 border-b border-line py-7 text-fg"
    >
      <span className="w-[88px] shrink-0 pt-[7px] font-mono text-xs text-mut">
        {formatDate(post.date)}
      </span>
      <div className="min-w-0 flex-1 basis-80">
        <h3 className="mb-2 font-display text-2xl font-bold leading-tight tracking-tight transition-colors group-hover:text-acc sm:text-[26px]">
          {post.title}
        </h3>
        <p className="mb-2.5 max-w-[560px] leading-relaxed text-body">{post.summary}</p>
        <small className="font-mono text-xs text-acc">{CATEGORIAS[post.category].label}</small>
      </div>
    </Link>
  );
}
