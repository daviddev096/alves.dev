# Arquitetura em camadas

O código de `src/` é dividido em camadas. A regra é uma só: **as dependências apontam para dentro**. O domínio não conhece ninguém; quem está nas bordas conhece quem está no centro.

```
        app  ──────────────►  (todas as camadas)
         │
         ▼
 presentation ─► domain ◄─ application ◄─ infrastructure
         │                                     │
         └──────────► config ◄─────────────────┘
```

| Camada | O que tem | Pode importar | Pacotes externos |
|---|---|---|---|
| `domain` | Regras puras: categorias, artigos, busca, recados, figurinhas | só `domain` | não |
| `application` | Casos de uso (`post-service`, `recado-service`) e portas (interfaces dos repositórios) | `domain` | não |
| `infrastructure` | Leitura dos `.mdx`, Supabase, limitador em memória, `container.ts` | `application`, `domain`, `config` | sim |
| `presentation` | Componentes React, hook `useRecados`, clientes do navegador, render do MDX | `domain`, `config` | sim |
| `config` | Dados do site (`site.ts`) | só `config` | não |
| `app` | Rotas e páginas do Next.js (finas: pegam dados do serviço e mostram) | todas | sim |

## Como as peças se ligam

- **Portas** (`application/ports`) dizem *o que* a aplicação precisa: `PostRepository`, `RecadoRepository`, `LimitadorDeTaxa`.
- **Adaptadores** (`infrastructure`) dizem *como*: `post-fs-repository` lê arquivos, `recado-supabase-repository` fala com o Supabase.
- **`infrastructure/container.ts`** é o único lugar que escolhe qual adaptador usar e entrega os serviços prontos (`postService`, `recadoService`). Só `src/app` importa o container, e só no servidor.
- Os serviços devolvem resultados explícitos (`criado`, `limite`, `invalido`...). Quem traduz isso para HTTP é a rota `app/api/recados/route.ts`.

## Exemplos de onde mexer

- **Mudar uma regra** (tamanho máximo do recado, o que é um endereço válido): `domain/`.
- **Trocar o Supabase por outro banco**: crie um novo adaptador em `infrastructure/` que cumpra `RecadoRepository` e troque no `container.ts`. Nada mais muda.
- **Buscar artigos em outro lugar** (um CMS, por exemplo): mesmo caminho, com `PostRepository`.
- **Mudar o visual**: `presentation/` e `app/globals.css`.
- **Nova página**: uma pasta em `app/` que chama um serviço e usa componentes de `presentation/`.

## Conferindo a regra

```bash
npm run check:camadas
```

O script `scripts/verificar-camadas.mjs` lê todos os imports de `src/` e falha se alguma camada importar o que não deveria (por exemplo, `domain` importando `next`, ou `presentation` importando `infrastructure`).
