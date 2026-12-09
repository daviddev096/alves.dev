export const CATEGORIAS = {
  java: {
    label: 'Java',
    descricao: 'O foco principal: a linguagem, o ecossistema e o dia a dia de quem programa.',
  },
  engenharia: {
    label: 'Engenharia e computação',
    descricao: 'Algoritmos, estruturas de dados, arquitetura e os fundamentos por trás do código.',
  },
  ia: {
    label: 'Inteligência artificial',
    descricao: 'Como a IA funciona por dentro, o que ela consegue fazer e como usá-la a seu favor.',
  },
  noticias: {
    label: 'Notícias',
    descricao: 'O que aconteceu na tecnologia, contado sem pressa e com contexto.',
  },
  curiosidades: {
    label: 'Curiosidades',
    descricao: 'Histórias e fatos curiosos do mundo da computação.',
  },
} as const;

export type CategoriaId = keyof typeof CATEGORIAS;
export const CATEGORIA_IDS = Object.keys(CATEGORIAS) as CategoriaId[];

export function ehCategoria(valor: unknown): valor is CategoriaId {
  return typeof valor === 'string' && Object.prototype.hasOwnProperty.call(CATEGORIAS, valor);
}
