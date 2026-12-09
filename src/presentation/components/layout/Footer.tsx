import Link from 'next/link';
import { SITE } from '@/config/site';

export function Footer() {
  return (
    <footer className="mt-8 flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-line pb-12 pt-8 text-sm text-mut">
      <span>
        © {new Date().getFullYear()} {SITE.name} · {SITE.author}
      </span>
      <span className="flex flex-wrap gap-x-4 gap-y-1">
        <a href={SITE.github} className="text-fg hover:text-acc">
          GitHub
        </a>
        <Link href="/artigos" className="text-fg hover:text-acc">
          Artigos
        </Link>
        <Link href="/mural" className="text-fg hover:text-acc">
          Mural
        </Link>
        <a href="/feed.xml" className="text-fg hover:text-acc">
          RSS
        </a>
      </span>
    </footer>
  );
}
