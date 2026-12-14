-- Dados fictícios de demonstração (LGPD: nenhum dado real).
-- Não é migração: roda no `supabase db reset` local. No projeto remoto,
-- cole este arquivo no SQL Editor do Supabase. Pode ser executado mais de uma vez.

insert into public.students (id, name, email, registration, status, created_at, updated_at) values
  ('a66fcbc5-b50a-5f41-ad08-5bdf2464c41e', 'Ana Clara Souza',        'ana.souza@escola.example',        '20260001', 'active',      '2026-02-02T10:00:00Z', '2026-03-01T10:30:00Z'),
  ('5d700e22-58ed-53f1-9608-aff385dc6790', 'Gabriel Pereira Lima',   'gabriel.lima@escola.example',     '20260002', 'active',      '2026-02-02T11:00:00Z', '2026-03-02T13:30:00Z'),
  ('1f3788f3-d3f1-533b-9206-d36ff3e40870', 'Mariana Oliveira',       'mariana.oliveira@escola.example', '20260003', 'active',      '2026-02-03T12:00:00Z', '2026-03-03T16:30:00Z'),
  ('a245d5ec-5d7a-584b-ad9c-e29d1aded480', 'Bruna Costa Ribeiro',    null,                              '20260004', 'active',      '2026-02-03T13:00:00Z', '2026-03-04T19:30:00Z'),
  ('d99bc2af-d3a5-507e-b692-7b174bc659b3', 'Pedro Henrique Alves',   'pedro.alves@escola.example',      '20260005', 'active',      '2026-02-04T14:00:00Z', '2026-03-05T12:30:00Z'),
  ('b1920350-5d7e-5657-9f75-56fdf69d0f33', 'Larissa Martins',        'larissa.martins@escola.example',  '20260006', 'active',      '2026-02-04T15:00:00Z', '2026-03-06T15:30:00Z'),
  ('2614ca96-53b1-5980-8d61-880cff5c178a', 'Rafael Santos Rocha',    'rafael.rocha@escola.example',     '20260007', 'active',      '2026-02-05T16:00:00Z', '2026-03-07T18:30:00Z'),
  ('8e9784ea-48ff-564d-922a-8272bbbc2d93', 'Beatriz Fernandes',      null,                              '20260008', 'active',      '2026-02-05T17:00:00Z', '2026-03-08T11:30:00Z'),
  ('48e6659c-e702-526d-8e31-3e8a39135bee', 'Lucas Gomes Barbosa',    'lucas.barbosa@escola.example',    '20260009', 'active',      '2026-02-06T18:00:00Z', '2026-03-09T14:30:00Z'),
  ('b062a8fb-ba18-5d15-9fcd-0ecb2d98382b', 'Camila Araújo',          'camila.araujo@escola.example',    '20260010', 'active',      '2026-02-06T19:00:00Z', '2026-03-10T17:30:00Z'),
  ('3d3911b6-3804-5cf3-b6e3-b11c5c5e5cec', 'Thiago Carvalho',        'thiago.carvalho@escola.example',  '20260011', 'active',      '2026-02-07T10:00:00Z', '2026-03-11T10:30:00Z'),
  ('7ea5e0a8-1947-5626-a062-ebaaf43c49c1', 'Julia Mendes Nogueira',  null,                              '20260012', 'inactive',    '2026-02-07T11:00:00Z', '2026-03-12T13:30:00Z'),
  ('ae3c5a07-ea8f-53e9-aa52-4bc9e2a4a1bc', 'Matheus Ribeiro Dias',   'matheus.dias@escola.example',     '20260013', 'inactive',    '2026-02-08T12:00:00Z', '2026-03-13T16:30:00Z'),
  ('468c3311-2097-509a-83d4-e6a68f1c2cc8', 'Isabela Teixeira',       'isabela.teixeira@escola.example', '20260014', 'transferred', '2026-02-08T13:00:00Z', '2026-03-14T19:30:00Z'),
  ('55087db7-a54c-5532-b3d0-6b79918cc2f1', 'Felipe Moreira Castro',  'felipe.castro@escola.example',    '20260015', 'transferred', '2026-02-09T14:00:00Z', '2026-03-15T12:30:00Z')
on conflict (id) do nothing;
