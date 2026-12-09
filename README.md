# alves.dev

Espaço de aprendizado do David Alves: o registro da evolução nos estudos de **Java, engenharia e computação, IA, notícias e curiosidades** de tecnologia, ensinando o que se aprende (junto com os vídeos e posts das redes).
Feito com Next.js (App Router), TypeScript, Tailwind CSS v4 e artigos em MDX, com tema claro e escuro, busca, arquivo por mês e mural de recados com figurinhas animadas.

## Rodar no seu computador

Precisa do Node.js 20.9 ou mais novo (`node -v`).

```bash
npm install
npm run dev
# abra http://localhost:3000
```

Outros comandos:

```bash
npm run build       # gera a versão de produção (faz também a checagem de tipos)
npm run start       # roda a versão de produção
npm run typecheck   # só confere os tipos do TypeScript
npm run check:camadas # confere a separação em camadas
```

## Escrever um artigo novo

A pasta `content/posts/` começa vazia: o site mostra "os primeiros artigos estão a caminho" até você publicar o primeiro.

1. Copie `content/_modelo.mdx` para `content/posts/`, por exemplo `merge-sort.mdx`. O nome do arquivo vira o endereço: `/artigos/merge-sort`.
   Use só letras minúsculas, números e hífens.
2. Comece com o cabeçalho (frontmatter):

````mdx
---
title: "Merge Sort em Java"
date: "2026-12-10"
summary: "Dividir para conquistar: como ordenar em O(n log n)."
category: "java"
tags: ["algoritmos", "ordenação"]
---

O texto vem aqui, em Markdown.

## Código

```java
// seu código
```

<Dica>

Uma caixa de destaque.

</Dica>
````

3. `category` pode ser: `java`, `engenharia`, `ia`, `noticias` ou `curiosidades`.
4. Publicar é só enviar para o GitHub:

```bash
git add .
git commit -m "post: merge sort"
git push
```

A Vercel publica sozinha em cerca de 1 minuto.

**Cuidado com o MDX:** fora dos blocos de código, os caracteres `<` e `{` têm significado especial. Para escrever "a < b" no meio do texto, coloque entre crases: `a < b`.

## O que já vem pronto

- **Tema claro e escuro:** o botão fica no cabeçalho. Na primeira visita, o site usa o tema do aparelho; depois, lembra a escolha.
- **Arquivo e busca:** em `/artigos`, a busca procura no título, no resumo, nas tags e no texto inteiro, e os artigos aparecem agrupados por mês. Os temas da página inicial já levam ao filtro certo.
- **SEO e feed:** sitemap, robots, RSS em `/feed.xml` e dados estruturados em cada artigo.
- **Mural de recados:** na página `/mural` e no fim de cada artigo (veja abaixo).

## Mural de recados

Sem configurar nada, o mural funciona em **modo local**: o recado fica salvo só no navegador de quem escreveu (serve para testar).

Para todos verem os recados de todos, use o plano gratuito do Supabase:

1. Crie uma conta e um projeto em https://supabase.com
2. No **SQL Editor**, rode:

```sql
create table public.recados (
  id bigint generated always as identity primary key,
  topico text not null check (topico ~ '^(mural|post:[a-z0-9-]{1,80})$'),
  nome text not null check (char_length(nome) between 1 and 30),
  mensagem text not null check (char_length(mensagem) between 1 and 300),
  sticker text,
  visivel boolean not null default true,
  created_at timestamptz not null default now()
);

create index recados_topico_idx on public.recados (topico, created_at desc);

-- Segurança: com o RLS ligado e nenhuma política criada, ninguém acessa a tabela
-- pela chave pública. Só o servidor do site (chave service_role) lê e escreve.
alter table public.recados enable row level security;
```

3. Em **Project Settings > API**, copie a *Project URL* e a chave **service_role**.
4. Crie o arquivo `.env.local` (modelo em `.env.example`) e preencha:

```
SUPABASE_URL=https://SEU-PROJETO.supabase.co
SUPABASE_SERVICE_ROLE_KEY=sua-chave-service-role
```

5. Na Vercel, cadastre as mesmas duas variáveis em **Settings > Environment Variables**.

A chave `service_role` fica **só no servidor** (lidas em `src/infrastructure/config/env.ts` e usadas só pela rota `src/app/api/recados/route.ts`). Nunca coloque o prefixo `NEXT_PUBLIC_` nela e nunca envie o `.env.local` para o GitHub (o `.gitignore` já protege).

**Moderação e spam:** o servidor valida tamanho e tema, descarta robôs que preenchem um campo invisível e limita a 5 recados por minuto por IP (um freio básico). Para esconder um recado, abra a tabela `recados` no Supabase e desmarque a coluna `visivel`. Se o spam virar problema, o próximo passo é um captcha gratuito, como o Cloudflare Turnstile.

## Publicar na Vercel (grátis)

1. Envie o projeto para um repositório no GitHub:

```bash
git init
git add .
git commit -m "feat: alves.dev"
git branch -M main
git remote add origin https://github.com/daviddev096/alves.dev.git
git push -u origin main
```

2. Em https://vercel.com, entre com sua conta do GitHub e clique em **Add New > Project**.
3. Escolha o repositório. A Vercel reconhece o Next.js sozinha: é só clicar em **Deploy**.
4. Em **Settings > Environment Variables**, cadastre `NEXT_PUBLIC_SITE_URL` (o endereço do site) e, se for usar o mural compartilhado, as variáveis do Supabase. Depois faça um novo deploy.
5. Você ganha um endereço gratuito como `alves-dev.vercel.app`. Cada `git push` atualiza o site.

**Domínio `alves.dev`:** é pago e precisa estar disponível no registrador que você escolher. Depois de comprar, adicione em **Settings > Domains** na Vercel e siga as instruções de DNS.

## Manter atualizado

O Next.js lança correções de segurança com frequência. De tempos em tempos:

```bash
npm update
npm run build
```

## Estrutura

O código é separado em camadas (explicação completa em [ARQUITETURA.md](ARQUITETURA.md)):

```
alves-dev/
├── content/
│   ├── posts/            ← seus artigos (.mdx); começa vazia
│   └── _modelo.mdx       ← modelo para copiar (não aparece no site)
├── scripts/verificar-camadas.mjs
├── src/
│   ├── app/              ← rotas e páginas (finas): início, artigos, mural, sobre, API, RSS, sitemap
│   ├── presentation/     ← o que aparece na tela: componentes, hook do mural, MDX
│   ├── application/      ← casos de uso (serviços) e portas (interfaces)
│   ├── domain/           ← regras puras: categorias, artigos, busca, recados, figurinhas
│   ├── infrastructure/   ← arquivos .mdx, Supabase, limitador e o container que liga tudo
│   └── config/           ← dados do site
├── .env.example
└── package.json
```

Para mudar nome e links do site, edite `src/config/site.ts`; os temas (categorias) ficam em `src/domain/categoria.ts`. As cores estão no começo de `src/app/globals.css`.

```bash
npm run check:camadas   # confere se nenhuma camada importa o que não deveria
```
