'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const LINKS = [
  { href: '/', label: 'Início' },
  { href: '/artigos', label: 'Artigos' },
  { href: '/mural', label: 'Mural' },
  { href: '/sobre', label: 'Sobre' },
];

export function NavLinks() {
  const pathname = usePathname();

  return (
    <nav aria-label="Principal" className="flex flex-wrap">
      {LINKS.map((link) => {
        const ativo = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={ativo ? 'page' : undefined}
            className={`inline-flex min-h-11 items-center px-3 text-[15px] transition-colors ${
              ativo ? 'font-semibold text-fg' : 'text-mut hover:text-fg'
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
