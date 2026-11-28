# AutoArt Multimarcas — Site + Painel

Site institucional e catálogo de veículos da **AutoArt Multimarcas** (Baependi/MG), com **painel administrativo** para a loja gerenciar o estoque.

- **Stack:** Next.js 14 (App Router) + TypeScript
- **Banco / Login / Fotos:** Supabase (PostgreSQL + Auth + Storage)
- **Design:** tema claro premium com identidade verde esmeralda; fontes Figtree + Inter

> O site **funciona sem Supabase** usando veículos de exemplo (seed). Ao configurar o Supabase, ele passa a usar o estoque real automaticamente, e o painel `/admin` é liberado.

---

## 1. Rodar localmente

```bash
npm install
cp .env.example .env.local   # edite os valores (veja abaixo)
npm run dev                  # http://localhost:3000
```

Sem `.env.local`, o site abre com os veículos de exemplo.

## 2. Configurar o Supabase (estoque real + painel)

1. Crie um projeto em https://supabase.com.
2. Em **Project Settings → API**, copie a **Project URL** e a **anon public key** para o `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-anon-key
   NEXT_PUBLIC_WHATSAPP_PRINCIPAL=5535998843108
   ```
3. Em **SQL Editor → New query**, cole e rode o conteúdo de [`supabase/schema.sql`](supabase/schema.sql).
   Isso cria as tabelas (`vehicles`, `vehicle_photos`, `leads`), as permissões (RLS) e o bucket de fotos `veiculos`.
4. Crie o login da equipe em **Authentication → Users → Add user** (e-mail + senha).
5. Reinicie o `npm run dev`. Acesse **`/admin`** e entre com esse usuário.

## 3. Painel administrativo (`/admin`)

A equipe consegue, sem precisar de um desenvolvedor:
- Cadastrar carros e motos (com tipo de carroceria: hatch, sedã, SUV, picape, moto);
- Adicionar várias **fotos** e definir a **foto de capa**;
- Editar informações e preços;
- Marcar veículos como **vendido** / reservado / disponível;
- **Destacar** veículos na página inicial;
- Excluir veículos do catálogo.

## 4. Deploy (Vercel)

1. Suba o repositório no GitHub.
2. Em https://vercel.com, **New Project → Import** o repositório.
3. Em **Environment Variables**, adicione as mesmas 3 variáveis do `.env.local`.
4. Deploy. (Build command e output são detectados automaticamente.)

## 5. Estrutura

```
src/
  app/
    (site)/            # site público (home, catálogo, veículo, financiamento, compra & troca, contato)
    admin/             # painel da loja (login + CRUD de veículos + fotos)
    layout.tsx         # layout raiz
    globals.css        # design system (tema + componentes)
  components/          # Header, Footer, cards, formulários, ícones, admin/*
  lib/                 # tipos, dados (Supabase + seed), vendedores, helpers
supabase/schema.sql    # schema do banco + RLS + storage
```

## Dados da loja

Endereço, vendedores (WhatsApp) e horários ficam em [`src/lib/sellers.ts`](src/lib/sellers.ts).
