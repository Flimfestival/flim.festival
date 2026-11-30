-- Mudanças de 30/11/2026 na programação de sábado (12/12), a pedido da organização:
-- - a mesa redonda "Mulheres Lendo Mulheres" passa para 9h30 (antes 15h15);
-- - o painel "Literatura e identidade" (ALAM) passa para 15h15 (antes 9h30);
-- - a oficina de desenho criativo passa a se chamar oficina de pintura criativa (o id continua
--   "oficina-desenho", porque já tem inscrições).
-- Os pares de atividades no mesmo horário mudam junto: a mesa coincide com a oficina Dissertar (9h), e o
-- painel da ALAM, com as oficinas de poesia (14h) e de pintura criativa (15h30). Um par novo só é
-- cadastrado se ninguém já estiver inscrito nas duas atividades.
-- Não mexe nas inscrições feitas. Pode ser rodado mais de uma vez.
-- Rode depois de 20261111120000_limite_autores_lancamento.sql.

update public.atividades a
   set quando = v.quando, ordem = v.ordem
  from (values
    ('mesa-redonda', '12/12 (sáb), 9h30 · Casa de Cultura', 2),
    ('painel-2', '12/12 (sáb), 11h30 · Casa de Cultura', 3),
    ('painel-3', '12/12 (sáb), 14h · Casa de Cultura', 4),
    ('painel-1', '12/12 (sáb), 15h15 · Casa de Cultura', 5)
  ) as v(id, quando, ordem)
 where a.id = v.id;

update public.atividades set titulo = 'Oficina de pintura criativa' where id = 'oficina-desenho';

delete from public.atividades_simultaneas
 where (atividade_a, atividade_b) in (
   ('oficina-redacao', 'painel-1'),
   ('oficina-leitura', 'painel-1'),
   ('oficina-poesia', 'mesa-redonda'),
   ('oficina-desenho', 'mesa-redonda')
 );

insert into public.atividades_simultaneas (atividade_a, atividade_b)
select v.a, v.b
  from (values
    ('oficina-redacao', 'mesa-redonda'),
    ('oficina-poesia', 'painel-1'),
    ('oficina-desenho', 'painel-1')
  ) as v(a, b)
 where not exists (select 1 from public.inscricoes i where i.atividades @> array[v.a, v.b])
on conflict do nothing;
