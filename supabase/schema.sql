-- ============================================================
-- AutoArt Multimarcas — schema do banco (Supabase / PostgreSQL)
-- Rode este SQL em: Supabase > SQL Editor > New query > Run
-- ============================================================

create extension if not exists "pgcrypto";

-- ---------- Veículos ----------
create table if not exists public.vehicles (
  id uuid primary key default gen_random_uuid(),
  tipo text not null check (tipo in ('carro','moto')),
  marca text not null,
  modelo text not null,
  versao text default '',
  ano int not null,
  km int default 0,
  cambio text default '',
  combustivel text default '',
  cor text default '',
  preco numeric default 0,
  body text default 'hatch' check (body in ('hatch','sedan','suv','pickup','moto')),
  status text default 'disponivel' check (status in ('disponivel','reservado','vendido')),
  destaque boolean default false,
  descricao text default '',
  created_at timestamptz default now()
);

-- ---------- Fotos dos veículos ----------
create table if not exists public.vehicle_photos (
  id uuid primary key default gen_random_uuid(),
  vehicle_id uuid references public.vehicles(id) on delete cascade,
  url text not null,
  ordem int default 0,
  capa boolean default false,
  created_at timestamptz default now()
);
create index if not exists idx_photos_vehicle on public.vehicle_photos(vehicle_id);

-- ---------- Leads (contatos recebidos) ----------
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  tipo text,            -- interesse | financiamento | troca
  nome text,
  telefone text,
  veiculo text,
  mensagem text,
  created_at timestamptz default now()
);

-- ============================================================
-- Row Level Security
-- ============================================================
alter table public.vehicles enable row level security;
alter table public.vehicle_photos enable row level security;
alter table public.leads enable row level security;

-- Leitura pública do estoque
drop policy if exists "vehicles_public_read" on public.vehicles;
create policy "vehicles_public_read" on public.vehicles for select using (true);
drop policy if exists "photos_public_read" on public.vehicle_photos;
create policy "photos_public_read" on public.vehicle_photos for select using (true);

-- Escrita somente para usuários autenticados (equipe da loja)
drop policy if exists "vehicles_auth_write" on public.vehicles;
create policy "vehicles_auth_write" on public.vehicles for all to authenticated using (true) with check (true);
drop policy if exists "photos_auth_write" on public.vehicle_photos;
create policy "photos_auth_write" on public.vehicle_photos for all to authenticated using (true) with check (true);

-- Leads: qualquer visitante pode enviar; só a equipe lê
drop policy if exists "leads_public_insert" on public.leads;
create policy "leads_public_insert" on public.leads for insert with check (true);
drop policy if exists "leads_auth_read" on public.leads;
create policy "leads_auth_read" on public.leads for select to authenticated using (true);

-- ============================================================
-- Storage: bucket público para as fotos dos veículos
-- ============================================================
insert into storage.buckets (id, name, public)
values ('veiculos','veiculos', true)
on conflict (id) do nothing;

drop policy if exists "veiculos_public_read" on storage.objects;
create policy "veiculos_public_read" on storage.objects for select using (bucket_id = 'veiculos');
drop policy if exists "veiculos_auth_insert" on storage.objects;
create policy "veiculos_auth_insert" on storage.objects for insert to authenticated with check (bucket_id = 'veiculos');
drop policy if exists "veiculos_auth_update" on storage.objects;
create policy "veiculos_auth_update" on storage.objects for update to authenticated using (bucket_id = 'veiculos');
drop policy if exists "veiculos_auth_delete" on storage.objects;
create policy "veiculos_auth_delete" on storage.objects for delete to authenticated using (bucket_id = 'veiculos');

-- Para criar o login da equipe: Supabase > Authentication > Users > Add user
-- (defina e-mail e senha; é com esse login que o painel /admin é acessado).
