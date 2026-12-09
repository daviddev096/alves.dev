/** Dados do site. Camada de configuração: não depende de nenhuma outra. */
export const SITE = {
  name: 'alves.dev',
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://alves.dev').replace(/\/$/, ''),
  description:
    'Meu espaço de aprendizado: a evolução dos meus estudos em Java, engenharia e computação, IA e tecnologia, ensinando o que aprendo.',
  author: 'David Alves',
  github: 'https://github.com/daviddev096',
} as const;
