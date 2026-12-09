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
          Eu sou o David Alves, desenvolvedor em formação. Estudo Java, Spring Boot e Angular e
          gosto de resolver as coisas pelo terminal.
        </p>
        <p>
          O alves.dev é o meu espaço de aprendizado: aqui eu documento a minha evolução nos estudos
          e passo adiante o que estou aprendendo. Ensinar o que se aprende é uma das minhas formas
          de estudar.
        </p>
        <p>
          As postagens daqui, junto com os vídeos do Instagram e os posts do LinkedIn e do YouTube
          Shorts, são esse registro. Java é o assunto principal, mas também entram engenharia e
          computação em geral, inteligência artificial, notícias e curiosidades do mundo da
          tecnologia.
        </p>
        <p>
          Estou aprendendo junto com quem lê: se achar algum erro ou tiver uma sugestão, deixe um
          recado no mural.
        </p>
        <p>
          Também toco a DTech, uma assistência técnica de informática em domicílio em São Luís (MA).
        </p>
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
