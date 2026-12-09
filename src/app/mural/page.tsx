import type { Metadata } from 'next';
import { TOPICO_MURAL } from '@/domain/recado';
import { Recados } from '@/presentation/components/recados/Recados';
import { SectionHead } from '@/presentation/components/ui/SectionHead';

export const metadata: Metadata = {
  title: 'Mural de recados',
  description: 'Deixe um recado com uma figurinha animada, como nos velhos tempos da internet.',
  alternates: { canonical: '/mural' },
};

export default function MuralPage() {
  return (
    <section className="pb-20 pt-4">
      <h1 className="mb-6 font-display text-[clamp(32px,5.6vw,56px)] font-bold leading-[1.05] tracking-[-0.03em]">
        Mural de recados
      </h1>
      <p className="mb-10 max-w-[560px] text-lg leading-relaxed text-body">
        Passou por aqui? Deixe um recado e escolha uma figurinha animada.
      </p>
      <SectionHead title="Assine o mural" aside="até 300 caracteres" />
      <Recados topico={TOPICO_MURAL} titulo="Mural de recados" />
    </section>
  );
}
