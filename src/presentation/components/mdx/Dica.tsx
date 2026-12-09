import type { ReactNode } from 'react';

/** Caixa de destaque para usar dentro dos artigos: <Dica> ... </Dica> */
export function Dica({ children }: { children: ReactNode }) {
  return (
    <aside className="not-prose my-6 rounded-xl border border-line bg-soft p-4 text-[15px] leading-relaxed text-body">
      <span className="mb-1 block font-mono text-xs uppercase tracking-wider text-acc">Dica</span>
      {children}
    </aside>
  );
}
