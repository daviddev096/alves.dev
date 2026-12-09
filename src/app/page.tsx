import Link from 'next/link';
import { CATEGORIAS, CATEGORIA_IDS } from '@/domain/categoria';
import { postService } from '@/infrastructure/container';
import { PostRow } from '@/presentation/components/posts/PostRow';
import { ArrowRight } from '@/presentation/components/ui/Icons';
import { SectionHead } from '@/presentation/components/ui/SectionHead';

const PASSOS = [
  {
    titulo: 'Estudo',
    texto: 'Aprendo um assunto de Java, computação ou inteligência artificial.',
  },
  {
    titulo: 'Registro',
    texto: 'Anoto aqui o que entendi, com código e exemplos, para acompanhar a minha evolução.',
  },
  {
    titulo: 'Ensino',
    texto:
      'Explico o que aprendi nas postagens daqui e nos vídeos do Instagram. Ensinar me ajuda a fixar.',
  },
];

export default async function HomePage() {
  const recentes = await postService.recentes(3);

  return (
    <>
      <section className="pb-20 pt-14 sm:pb-24 sm:pt-28">
        <p className="mb-7 font-mono text-xs uppercase tracking-[0.1em] text-acc">
          Diário de estudos · Java · Computação · IA
        </p>
        <h1 className="mb-8 font-display text-[clamp(40px,7.4vw,84px)] font-bold leading-none tracking-[-0.035em]">
          Java no centro, <span className="text-hl">a tecnologia em volta.</span>
        </h1>
        <p className="mb-9 max-w-[560px] text-lg leading-relaxed text-body sm:text-[19px]">
          Este é o meu espaço de aprendizado. Aqui eu documento a minha evolução nos estudos de Java,
          computação e IA e passo adiante o que estou aprendendo, porque ensinar é uma das minhas
          formas de estudar.
        </p>
        <Link
          href="/artigos"
          className="inline-flex min-h-11 items-center gap-2 border-b-2 border-acc font-semibold text-fg transition-colors hover:text-acc"
        >
          Ler os artigos <ArrowRight />
        </Link>
      </section>

      <section className="pb-20 sm:pb-24">
        <SectionHead title="Como funciona" aside="estudar, registrar, ensinar" />
        <ol className="m-0 list-none p-0">
          {PASSOS.map((passo, i) => (
            <li key={passo.titulo} className="flex gap-6 border-b border-line py-6">
              <span className="w-8 shrink-0 pt-1 font-mono text-xs text-acc">0{i + 1}</span>
              <div>
                <h3 className="mb-1.5 font-display text-xl font-bold tracking-tight sm:text-2xl">
                  {passo.titulo}
                </h3>
                <p className="max-w-[540px] leading-relaxed text-body">{passo.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="pb-20 sm:pb-24">
        <SectionHead title="Temas" aside="o que você encontra aqui" />
        {CATEGORIA_IDS.map((id) => (
          <Link
            key={id}
            href={`/artigos?tema=${id}`}
            className="group flex items-center justify-between gap-6 border-b border-line py-6 text-fg"
          >
            <div>
              <h3 className="mb-1.5 font-display text-xl font-bold tracking-tight transition-colors group-hover:text-acc sm:text-2xl">
                {CATEGORIAS[id].label}
              </h3>
              <p className="max-w-[540px] leading-relaxed text-body">{CATEGORIAS[id].descricao}</p>
            </div>
            <span className="shrink-0 text-mut transition-colors group-hover:text-acc">
              <ArrowRight size={20} />
            </span>
          </Link>
        ))}
      </section>

      <section className="pb-20 sm:pb-24">
        <SectionHead title="Últimos artigos" />
        {recentes.length === 0 ? (
          <p className="max-w-[540px] pt-6 text-lg leading-relaxed text-body">
            Os primeiros artigos estão a caminho. Enquanto isso, assine o mural e acompanhe por aqui.
          </p>
        ) : (
          <>
            {recentes.map((post) => (
              <PostRow key={post.slug} post={post} />
            ))}
            <p className="pt-6">
              <Link
                href="/artigos"
                className="inline-flex min-h-11 items-center gap-2 font-semibold text-acc hover:text-fg"
              >
                Ver todos os artigos <ArrowRight />
              </Link>
            </p>
          </>
        )}
      </section>

      <section className="pb-20 sm:pb-24">
        <SectionHead title="Mural de recados" aside="deixe uma figurinha" />
        <p className="max-w-[560px] pt-6 text-lg leading-relaxed text-body">
          Passou por aqui? Assine o mural e escolha uma figurinha animada, como nos velhos tempos da
          internet.
        </p>
        <Link
          href="/mural"
          className="mt-5 inline-flex min-h-12 items-center rounded-full bg-btn px-7 font-display font-bold text-btnfg transition-colors hover:bg-btnh"
        >
          Assinar o mural
        </Link>
      </section>
    </>
  );
}
