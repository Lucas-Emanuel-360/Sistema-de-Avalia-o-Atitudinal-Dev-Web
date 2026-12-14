-- Marco de produção: somente a entidade central (students).
-- Referência de modelagem completa: docs/schema.sql.

-- gen_random_uuid() é nativo no PostgreSQL 13+; a extensão fica explícita
-- para não depender da versão do servidor.
create extension if not exists pgcrypto with schema extensions;

create table public.students (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text unique,
  registration text not null unique,
  status text not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint students_name_length check (char_length(btrim(name)) between 3 and 120),
  constraint students_registration_not_blank check (char_length(btrim(registration)) > 0),
  constraint students_status_check check (status in ('active', 'inactive', 'transferred'))
);

create index idx_students_status on public.students (status);

comment on table public.students is 'Estudantes. Sem RLS neste marco: dados fictícios, leitura pública com a chave anon.';
