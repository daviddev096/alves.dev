import type { Metadata } from 'next';
import { SITE } from '@/config/site';

export const metadata: Metadata = {
  title: 'Sobre',
  description: 'Quem escreve o alves.dev e o que você encontra por aqui.',
  alternates: { canonical: '/sobre' },
};

export default function SobrePage() {
  return (
    <section className="pb-20 pt-4">
      <h1 className="mb-8 font-display text-[clamp(32px,5.6vw,56px)] font-bold leading-[1.05] tracking-[-0.03em]">
        Sobre
      </h1>
      <div className="max-w-[600px] space-y-5 text-lg leading-relaxed text-body">
        {/* Edite este texto à vontade: é só o conteúdo desta página. */}
        <p>
          Prazer, sou o David Alves. Sou graduando em Engenharia de Software e apaixonado por tecnologia.
        </p>
        <p>
          O alves.dev é o meu espaço pessoal de aprendizado, criado para documentar minha evolução e compartilhar o conhecimento que venho adquirindo. Acredito que ensinar o que se aprende é uma das etapas mais eficientes do processo de estudo.
        </p>
        <p>
          Os artigos publicados aqui, somados aos conteúdos que produzo para o Instagram, LinkedIn e YouTube, compõem esse registro contínuo. Falo sobre programação, engenharia de software, computação, inteligência artificial e novidades da tecnologia.
        </p>
        <p>
          Este espaço está em constante evolução. Caso você encontre algum erro ou tenha sugestões de melhoria, fique à vontade para deixar um recado no mural.
        </p>
        <p>
          Paralelamente aos estudos, também atuo na gestão da DTech, prestando serviços de assistência técnica em informática em domicílio em São Luís (MA).        </p>
        <p>
          Código e projetos:{' '}
          <a href={SITE.github} className="font-semibold text-acc underline underline-offset-4">
            github.com/daviddev096
          </a>
        </p>
      </div>
    </section>
  );
}
