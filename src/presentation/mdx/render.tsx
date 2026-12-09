import { evaluate, type EvaluateOptions } from '@mdx-js/mdx';
import * as runtime from 'react/jsx-runtime';
import rehypeHighlight from 'rehype-highlight';
import remarkGfm from 'remark-gfm';
import { Dica } from '@/presentation/components/mdx/Dica';

/**
 * Compila o texto MDX de um artigo no servidor (durante o build) e devolve o conteúdo pronto.
 * Para criar um componente novo para usar dentro dos artigos, adicione-o em `components`.
 */
export async function renderMdx(source: string) {
  const { default: Conteudo } = await evaluate(source, {
    ...(runtime as unknown as Pick<EvaluateOptions, 'Fragment' | 'jsx' | 'jsxs'>),
    remarkPlugins: [remarkGfm],
    rehypePlugins: [[rehypeHighlight, { detect: false, ignoreMissing: true }]],
  });

  return <Conteudo components={{ Dica }} />;
}
