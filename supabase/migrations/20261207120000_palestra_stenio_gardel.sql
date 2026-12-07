-- Palestra com Stênio Gardel, no lugar da palestra de Socorro Acioli (cancelada em 03/12/2026):
-- sábado, 12/12, às 17h30, na Casa de Cultura, sem limite de vagas, como era a da Socorro.
-- A palestra da Socorro continua no banco com as inscrições já feitas; elas não passam para esta.
-- Pode ser rodado mais de uma vez. Rode antes de publicar o site com a palestra nova: sem esta linha,
-- o banco recusa inscrições que incluam "palestra-stenio-gardel".
-- Rode depois de 20261130120000_troca_painel_alam_mesa_redonda.sql.

insert into public.atividades (id, titulo, vagas, ordem, quando)
values ('palestra-stenio-gardel', 'Palestra com Stênio Gardel', null, 7, '12/12 (sáb), 17h30 · Casa de Cultura')
on conflict (id) do update
  set titulo = excluded.titulo, vagas = excluded.vagas, ordem = excluded.ordem, quando = excluded.quando;
