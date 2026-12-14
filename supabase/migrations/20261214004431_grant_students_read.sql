-- Leitura pública da tabela students (marco sem RLS e sem autenticação).
-- Só select: nenhuma permissão de escrita é concedida.
grant usage on schema public to anon, authenticated;
grant select on public.students to anon, authenticated;