# Sistema de Avaliação Atitudinal

Sistema web para registrar e acompanhar a avaliação atitudinal de estudantes. **Escopo da equipe:** o ciclo _observação → avaliação → devolutiva → diálogo_, com quatro perfis (professor, coordenação, estudante, responsável). A entidade central é o **estudante**; neste marco o sistema **lê** estudantes de um banco PostgreSQL (Supabase) e os exibe em uma aplicação Next.js hospedada na Vercel.

**URL pública:** https://sistemaavaliacaoatitudinal.vercel.app/students

**Integrantes:**

- Emanuel de Oliveira Campanha
- Douglas Mendes Correia
- Caio Luan Miranda de Almeida
- Lucas Emanuel Rodrigues Silva Maia

> Dados fictícios, sem autenticação, sem RLS, operações apenas de leitura. Apenas para fins didáticos.

## Stack

Node 24 · Next.js 16 (App Router) · TypeScript 7 · Tailwind CSS 4 · class-variance-authority · Supabase (PostgreSQL, `@supabase/ssr`) · Vercel.

## Pré-requisitos

- Node.js 24 e npm 10+
- Conta no [Supabase](https://supabase.com) e na [Vercel](https://vercel.com)
- Docker em execução, **só** se for usar o banco local (`supabase start`)

## Executar localmente

Há dois jeitos de ter um banco para a aplicação ler. Em ambos, a base é:

```bash
npm install
cp .env.example .env.local
```

### Opção A: projeto Supabase remoto (sem Docker)

1. Crie o projeto no Supabase (ver [Deploy](#deploy), passo 1) e aplique as migrações com `npx supabase link --project-ref <ref>` e `npx supabase db push --remote`.
2. Cole `supabase/seeds/students.sql` no SQL Editor do projeto e execute.
3. Preencha o `.env.local` com a URL e a chave publishable do projeto (_Settings → API_).
4. `npm run dev` e abra <http://localhost:3000>.

### Opção B: Supabase local (com Docker)

```bash
npx supabase start                # anote a URL e a chave publishable/anon e coloque no .env.local
npx supabase db reset             # aplica as migrações e roda o seed
npm run dev                       # http://localhost:3000
```

O Studio local (Table Editor) fica em <http://localhost:54323>.

> Nota: a equipe desenvolveu e validou contra o projeto remoto (opção A). O fluxo local da opção B segue a documentação do Supabase CLI, mas o `db reset` local ainda não foi executado pela equipe.

### Verificações e tipos

```bash
npm run typecheck
npm run build
npm run types      # regenera src/types/database.types.ts a partir do schema
```

O script `types` lê o schema do projeto remoto (`--project-id`); para ler o banco local, troque por `supabase gen types typescript --local`. Regenere os tipos sempre que o schema mudar.

## Deploy

1. **Banco remoto.** Crie um projeto no Supabase, rode `npx supabase link --project-ref <ref>` e `npx supabase db push --remote`. O `db push` aplica só as migrações; para popular, cole `supabase/seeds/students.sql` no SQL Editor do projeto remoto (o script pode ser rodado mais de uma vez).
2. **Variáveis.** No dashboard do Supabase, em _Settings → API_, copie a URL do projeto e a chave publishable.
3. **Vercel.** Importe o repositório (a Vercel detecta o Next.js sozinha). Em _Settings → Environment Variables_, crie `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` para Production, Preview e Development, com os valores do projeto **remoto**, e faça o deploy. As variáveis `NEXT_PUBLIC_*` entram no build: se mudarem, é preciso um novo deploy.
4. Cada push na `main` gera deploy de produção; cada pull request gera um preview com URL própria.

## Estrutura

```text
src/app/layout.tsx                        Layout raiz: tema, script anti-FOUC, cabeçalho, link "ir para o conteúdo"
src/app/page.tsx                          Redireciona / para /students
src/app/not-found.tsx                     Página 404 personalizada
src/app/globals.css                       Design tokens (@theme inline) e tema claro/escuro
src/app/students/layout.tsx               Cabeçalho comum às rotas de estudantes
src/app/students/page.tsx                 Listagem (Server Component) com busca por nome ou matrícula
src/app/students/loading.tsx              Estado de carregamento da listagem
src/app/students/error.tsx                Error boundary (Client Component, botão "Tentar de novo")
src/app/students/[studentId]/layout.tsx   Botão de voltar
src/app/students/[studentId]/loading.tsx  Carregamento do detalhe
src/app/students/[studentId]/page.tsx     Detalhe do estudante (Server Component)
src/components/ui/button.tsx              Button com variantes (CVA): variant e size
src/components/ui/text-field.tsx          TextField com variantes (CVA): size e estado de erro
src/components/theme/                     ThemeProvider, ThemeToggle e script anti-FOUC
src/components/students/                  StudentCard e StatusBadge
src/lib/supabase/client.ts                Cliente de navegador (Client Components)
src/lib/supabase/server.ts                Cliente de servidor (cookies via next/headers)
src/lib/data/students.ts                  listStudents e getStudent (consultas ao Supabase)
src/lib/utils/cn.ts                       Composição de classes (clsx + tailwind-merge)
src/lib/utils/format.ts                   Formatação de datas (pt-BR, fuso de São Paulo)
src/types/domain.ts                       Tipos do domínio
src/types/database.types.ts               Tipos do schema (gerados por `npm run types`)
supabase/config.jsonc                     Configuração do Supabase local
supabase/migrations/*_initial_schema.sql  Cria a tabela students (pgcrypto, CHECKs, UNIQUEs)
supabase/migrations/*_grant_students_read.sql  Libera só SELECT em students para anon e authenticated
supabase/seeds/students.sql               Seed: 15 estudantes fictícios
docs/schema.sql                           DDL de referência do modelo completo (18 tabelas)
docs/regras-de-negocio.md, validacao.md   Regras do domínio e registro das verificações
public/uml.png, public/der.png            Diagramas UML e ER
```

## Diagramas

![Diagrama de classes](public/uml.png)

![Diagrama entidade-relacionamento](public/der.png)

## Decisões de modelagem

A migração cria só a tabela `students`; as demais tabelas de `docs/schema.sql` entram nos marcos que as usarem.

- `id uuid` com `gen_random_uuid()`, `created_at` e `updated_at` com `now()`: padrão de todas as tabelas do modelo. `pgcrypto` é habilitado explicitamente para não depender da versão do PostgreSQL.
- `name`: `NOT NULL` com `CHECK` de 3 a 120 caracteres (descontando espaços nas pontas), para barrar nomes vazios.
- `registration`: `UNIQUE`, porque é o identificador que a escola reconhece; duas pessoas com a mesma matrícula seriam um erro de cadastro.
- `email`: opcional e `UNIQUE` (vários `NULL` são permitidos). Nem todo estudante tem e-mail.
- `status`: `CHECK (status in ('active','inactive','transferred'))`, espelhando o tipo `StudentStatus`. Texto com `CHECK` em vez de `enum` do Postgres, para mudar a lista com uma migração simples. Índice em `status` para filtros futuros.
- **Sem RLS ainda:** a leitura é pública com a chave publishable. É intencional, porque os dados são fictícios e a autenticação só chega depois. A RLS definitiva vem junto com a autenticação (Cap. 11).
- **Permissão de leitura explícita:** no projeto remoto, tabelas criadas por migração não ficam acessíveis à chave pública por padrão (o erro era `permission denied for table students`). A migração `grant_students_read` concede apenas `SELECT` a `anon` e `authenticated`, sem nenhuma permissão de escrita. Esses grants serão revistos junto com as políticas de RLS.
- A camada de dados converte `snake_case` do banco para o `Student` do domínio e devolve `null` para id malformado, para que `/students/abc` caia no 404 em vez de virar erro.

## Decisões de design

- **Tokens:** cores, fontes, raios e largura máxima ficam em `globals.css` (`:root` / `[data-theme="dark"]` e `@theme inline`). O JSX usa só classes semânticas (`bg-surface`, `text-muted`, `rounded-md`, `max-w-page`), sem hex nem valores avulsos.
- **Paleta:** fundo azul-acinzentado claro, azul-petróleo (`#0f5c6e`) como cor de ação. Os estados da matrícula usam verde (ativa), cinza (inativa) e âmbar (transferida), sempre com o texto do estado, nunca só a cor. Pares de texto e fundo foram escolhidos para ter contraste mínimo de 4,5:1.
- **Tipografia:** títulos em serifa do sistema (Iowan Old Style / Palatino / Georgia) e texto em sans do sistema. Sem fontes remotas, então não há atraso de carregamento.
- **Tema:** claro e escuro com `data-theme`. O script no `<head>` aplica a escolha salva (ou a preferência do sistema) antes da primeira pintura; `ThemeProvider` e `ThemeToggle` cuidam das trocas e do `localStorage`.
- **Acessibilidade:** `:focus-visible` global para todo elemento interativo, link "Ir para o conteúdo", `role="status"`/`role="alert"` nos estados, animações só com `motion-safe`.
- **Breakpoints:** mobile primeiro. A grade da listagem tem 1 coluna no mobile, 2 a partir de `sm` (640 px) e 3 a partir de `lg` (1024 px); a busca empilha no mobile e fica em linha a partir de `sm`; no detalhe, rótulo e valor ficam lado a lado a partir de `sm`.

## Limitações conhecidas

Dados fictícios, sem autenticação, sem RLS, operações apenas de leitura. O seed do projeto remoto é manual. `src/types/database.types.ts` deve ser regenerado com `npm run types` sempre que o schema mudar.
