import Link from 'next/link';
import { Logo } from '@/presentation/components/layout/Logo';
import { NavLinks } from '@/presentation/components/layout/NavLinks';
import { ThemeToggle } from '@/presentation/components/layout/ThemeToggle';

export function Header() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-6 sm:py-7">
      <Link
        href="/"
        className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-fg"
      >
        <Logo />
        <span>
          alves<span className="text-acc">.dev</span>
        </span>
      </Link>
      <div className="flex flex-wrap items-center">
        <NavLinks />
        <ThemeToggle />
      </div>
    </header>
  );
}
