'use client';

export function ThemeToggle() {
  function alternar() {
    const raiz = document.documentElement;
    const escuro = !raiz.classList.contains('dark');
    raiz.classList.toggle('dark', escuro);
    try {
      localStorage.setItem('theme', escuro ? 'dark' : 'light');
    } catch {
      /* sem armazenamento: o tema vale só nesta visita */
    }
  }

  return (
    <button
      type="button"
      onClick={alternar}
      aria-label="Alternar entre tema claro e escuro"
      className="ml-2 grid size-11 cursor-pointer place-items-center rounded-full border border-line text-fg transition-colors hover:border-acc hover:text-acc"
    >
      {/* sol: aparece no tema escuro */}
      <svg
        className="hidden dark:block"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
      {/* lua: aparece no tema claro */}
      <svg
        className="block dark:hidden"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" />
      </svg>
    </button>
  );
}
