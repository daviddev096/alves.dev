import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="py-24">
      <p className="mb-4 font-mono text-xs uppercase tracking-[0.1em] text-acc">erro 404</p>
      <h1 className="mb-6 font-display text-[clamp(32px,5.6vw,56px)] font-bold leading-[1.05] tracking-[-0.03em]">
        Página não encontrada
      </h1>
      <p className="mb-8 max-w-[520px] text-lg leading-relaxed text-body">
        O endereço pode ter mudado ou nunca ter existido. Volte ao começo ou veja os artigos.
      </p>
      <Link
        href="/artigos"
        className="inline-flex min-h-12 items-center rounded-full bg-btn px-7 font-display font-bold text-btnfg transition-colors hover:bg-btnh"
      >
        Ver os artigos
      </Link>
    </section>
  );
}
