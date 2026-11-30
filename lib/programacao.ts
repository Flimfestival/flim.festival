/*
 * Programação do FLIM, conforme o cronograma da organização.
 * Os horários indicam o início das atividades.
 * `dias` e `oficinas` alimentam a página /programacao; `atividadesInscricao` são as opções do formulário.
 */

// Temas das palestras, repetidos na agenda e nos destaques.
const temaBraulio = "Poesia que transforma";
const temaSocorro = "A história que só você pode contar";

export type ItemAgenda = {
  horario: string;
  titulo: string;
  detalhes?: string[];
  // Atividade com vagas limitadas, escolhida no formulário de inscrição.
  comInscricao?: boolean;
};

export type Dia = {
  id: string;
  data: string;
  titulo: string;
  local: string;
  itens: ItemAgenda[];
  notas?: string[];
};

export const dias: Dia[] = [
  {
    id: "dia-11",
    data: "Sexta-feira, 11 de dezembro",
    titulo: "Abertura",
    local: "Mirante do Canto",
    itens: [
      { horario: "16h", titulo: "Início da programação de abertura" },
      { horario: "17h", titulo: "Teatro Lusíadas", detalhes: ["Inês de Castro: A Rainha Morta."] },
      { horario: "17h15", titulo: "Apresentação musical", detalhes: ["Banda de Música Nair Austero Soares."] },
      {
        horario: "17h30",
        titulo: "Palestra com Bráulio Bessa",
        detalhes: [`Tema: ${temaBraulio}.`],
        comInscricao: true,
      },
    ],
    notas: ["Inscrição gratuita para 1.000 pessoas. Contribuição: 2 kg de alimentos."],
  },
  {
    id: "dia-12",
    data: "Sábado, 12 de dezembro",
    titulo: "Painéis Culturais Almino Afonso",
    local: "Casa de Cultura e Coreto",
    itens: [
      { horario: "9h", titulo: "Escola de Música Eliseu Ventania (EMEV)", detalhes: ["Apresentação de 15 minutos."] },
      {
        horario: "9h30",
        titulo: "Painel: Literatura e identidade",
        detalhes: ["Academia de Letras e Artes de Martins (ALAM)."],
        comInscricao: true,
      },
      { horario: "11h10", titulo: "Apresentação cultural", detalhes: ["Luiz Gonzaga (CEPAF), 15 minutos."] },
      {
        horario: "11h30",
        titulo: "Painel: Educação, oportunidade e evolução",
        detalhes: ["Genisa Raulino."],
        comInscricao: true,
      },
      { horario: "13h45", titulo: "Apresentação musical", detalhes: ["Clícia, violino, 15 minutos."] },
      {
        horario: "14h",
        titulo: "Painel: Escreva, leia... eternize-se",
        detalhes: ["Marilene Paiva."],
        comInscricao: true,
      },
      { horario: "15h", titulo: "Apresentação cultural", detalhes: ["Xaxado, 15 minutos."] },
      {
        horario: "15h15",
        titulo: "Mesa redonda: Mulheres Lendo Mulheres",
        detalhes: ["60 minutos. Mediação de Ângela Paiva; mais detalhes abaixo."],
        comInscricao: true,
      },
      {
        horario: "16h15",
        titulo: "Painel: Povo, natureza e poesia",
        detalhes: ["Poeta Antônio Francisco."],
        comInscricao: true,
      },
      {
        horario: "17h",
        titulo: "Premiação do concurso de desenho",
        detalhes: ["Na Feira Literária Fátima Baliza."],
      },
      {
        horario: "17h30",
        titulo: "Palestra com Socorro Acioli",
        detalhes: [`Tema: ${temaSocorro}.`, "Encerramento da programação na Casa de Cultura."],
        comInscricao: true,
      },
      {
        horario: "20h",
        titulo: "Sarau Poético Cosme Lemos",
        detalhes: ["Com o poeta Antônio Francisco e restaurante literário, no Coreto."],
      },
      { horario: "Após o sarau", titulo: "Trio Martinense", detalhes: ["No Coreto."] },
    ],
    notas: [
      "Público previsto: 110 pessoas por painel.",
      "Feira Literária Fátima Baliza: na Casa de Cultura durante todo o dia, ao mesmo tempo que os painéis, com a exposição dos desenhos e contação de histórias das 9h às 16h.",
      "As Oficinas Literárias Eliseu Ventania acontecem no mesmo dia, no Colégio Estadual Almino Afonso (veja abaixo).",
    ],
  },
  {
    id: "dia-13",
    data: "Domingo, 13 de dezembro",
    titulo: "Cortejo e concurso de redação",
    local: "Da Igreja do Rosário ao Colégio Estadual Almino Afonso",
    itens: [
      {
        horario: "8h",
        titulo: "Cortejo com fanfarra",
        detalhes: [
          "Saída da Igreja do Rosário até o Colégio Estadual Almino Afonso.",
          "Obrigatório para quem participa do concurso de redação.",
        ],
      },
      { horario: "8h30", titulo: "Fala do professor Paulo Henrique" },
      {
        horario: "9h",
        titulo: "Concurso de redação",
        detalhes: ["Tema: “Memórias do Meu Lugar”. Produção dos textos das 9h às 13h."],
        comInscricao: true,
      },
    ],
  },
];

export const categoriasRedacao = [
  { participantes: "4º e 5º ano", genero: "Conto" },
  { participantes: "6º ao 9º ano", genero: "Crônica" },
  { participantes: "1ª à 3ª série do Nível Médio", genero: "Texto dissertativo-argumentativo" },
];

export const oficinas: {
  titulo: string;
  local: string;
  data: string;
  itens: { horario: string; titulo: string; responsaveis: string; publico?: string }[];
  nota: string;
} = {
  titulo: "Oficinas Literárias Eliseu Ventania",
  local: "Colégio Estadual Almino Afonso",
  data: "Sábado, 12 de dezembro",
  itens: [
    { horario: "9h", titulo: "Dissertar: da ideia ao texto", responsaveis: "Professor Lucas Vinícius" },
    {
      horario: "10h30",
      titulo: "Estratégias de leitura e contação de histórias",
      responsaveis: "Programa de Extensão Biblioteca Ambulante e Literatura nas Escolas (BALE), UERN",
      publico: "Professores e mediadores",
    },
    { horario: "14h", titulo: "Poesia", responsaveis: "Manoel Cavalcante" },
    { horario: "15h30", titulo: "Desenho criativo", responsaveis: "Carlos Careca", publico: "Crianças atípicas" },
  ],
  nota: "Cada oficina tem 25 vagas. As oficinas acontecem ao mesmo tempo que os painéis da Casa de Cultura.",
};

// O concurso de desenho não tem inscrição pelo site: as inscrições foram feitas em papel e já estão encerradas.
export const concursoDesenho = {
  publico: "Estudantes do 1º ao 3º ano do Ensino Fundamental.",
  inscricao: "Encerrada. As inscrições foram feitas em papel.",
  premio: "Kit Faber-Castell. O desenho vencedor vai para a capa de um livro, e outros 20 desenhos selecionados, para as páginas internas.",
  exposicao: "Na Feira Literária Fátima Baliza, na Casa de Cultura.",
  quando: "Realização nas escolas, em data combinada com a organização. Premiação em 12 de dezembro, às 17h.",
};

// Mesa redonda proposta pelo Mulherio das Letras, Regional Zila Mamede (RN): sábado, 12/12, das 15h15 às
// 16h15, na Casa de Cultura, entre os painéis da tarde, com 110 vagas (atividade "mesa-redonda").
export const mesaRedonda = {
  titulo: "Mulheres Lendo Mulheres",
  subtitulo: "Leituras, afetos e redes de autoria feminina no Rio Grande do Norte",
  resumo:
    "Poetas, romancistas e mediadoras de leitura do Rio Grande do Norte conversam sobre clubes de leitura dedicados à literatura escrita por mulheres, a partir da experiência do Clube de Leitura Mulheres Lendo Mulheres e do Mulherio das Letras, Regional Zila Mamede. Em pauta: a invisibilidade histórica das autoras potiguares e brasileiras, a circulação de livros fora dos grandes centros e a formação de novos leitores e novas escritoras.",
  mediacao: "Ângela Paiva, professora e ex-reitora da Universidade Federal do Rio Grande do Norte (UFRN).",
  debatedoras: [
    "Amélia Freire, poeta.",
    "Carla Alves, professora, produtora cultural e mediadora do Clube de Leitura Mulheres Lendo Mulheres.",
    "Ana Cláudia Trigueiro, romancista e psicóloga.",
  ],
  organizacao: "Mulherio das Letras, Regional Zila Mamede (RN), e Clube de Leitura Mulheres Lendo Mulheres.",
  duracao: "60 minutos, com perguntas do público.",
  quando: "Sábado, 12 de dezembro, das 15h15 às 16h15, na Casa de Cultura",
  // Roteiro de 60 minutos, como na proposta.
  roteiro: [
    "15h15: abertura e apresentação, com a mediadora.",
    "15h22: rodada inicial, com as três debatedoras.",
    "15h40: diálogo sobre rede, autoria e território.",
    "15h58: perguntas do público.",
    "16h10: encerramento.",
  ],
  vagas: "110 vagas, com inscrição pelo site, aberta a estudantes e visitantes.",
};

export type AtividadeInscricao = {
  id: string;
  grupo: string;
  titulo: string;
  quando: string;
  detalhe?: string;
  // Último instante para se inscrever, com o fuso de Martins. Depois dele, a atividade fica fechada no
  // formulário e o servidor recusa a inscrição.
  inscricoesAte?: string;
};

// Atividades que acontecem no mesmo horário (sábado, 12/12): as oficinas no Colégio Estadual Almino
// Afonso começam junto com os painéis da Casa de Cultura. Cada pessoa escolhe só uma de cada par.
// A mesma lista existe no banco (tabela `atividades_simultaneas`); ao mudar aqui, mude lá também.
export const horariosSimultaneos: [string, string][] = [
  ["oficina-redacao", "painel-1"],
  ["oficina-leitura", "painel-1"],
  ["oficina-poesia", "painel-3"],
  ["oficina-desenho", "painel-4"],
  ["oficina-poesia", "mesa-redonda"],
  ["oficina-desenho", "mesa-redonda"],
];

// Atividades que acontecem no mesmo horário que a atividade informada.
export function simultaneas(id: string) {
  return horariosSimultaneos.flatMap(([a, b]) => (a === id ? [b] : b === id ? [a] : []));
}

// Atividades que pedem inscrição. O `id` é o valor gravado no banco; não altere depois de abrir as inscrições.
export const atividadesInscricao: AtividadeInscricao[] = [
  {
    id: "abertura",
    grupo: "Sexta, 11 de dezembro · Mirante do Canto",
    titulo: "Abertura com palestra de Bráulio Bessa",
    quando: "A partir das 16h",
    detalhe: "1.000 vagas. Contribuição: 2 kg de alimentos.",
  },
  {
    id: "painel-1",
    grupo: "Sábado, 12 de dezembro · Casa de Cultura",
    titulo: "Painel: Literatura e identidade",
    quando: "9h30",
    detalhe: "Academia de Letras e Artes de Martins (ALAM)",
  },
  {
    id: "painel-2",
    grupo: "Sábado, 12 de dezembro · Casa de Cultura",
    titulo: "Painel: Educação, oportunidade e evolução",
    quando: "11h30",
    detalhe: "Genisa Raulino",
  },
  {
    id: "painel-3",
    grupo: "Sábado, 12 de dezembro · Casa de Cultura",
    titulo: "Painel: Escreva, leia... eternize-se",
    quando: "14h",
    detalhe: "Marilene Paiva",
  },
  {
    id: "mesa-redonda",
    grupo: "Sábado, 12 de dezembro · Casa de Cultura",
    titulo: "Mesa redonda: Mulheres Lendo Mulheres",
    quando: "15h15",
    detalhe: "Mediação de Ângela Paiva",
  },
  {
    id: "painel-4",
    grupo: "Sábado, 12 de dezembro · Casa de Cultura",
    titulo: "Painel: Povo, natureza e poesia",
    quando: "16h15",
    detalhe: "Poeta Antônio Francisco",
  },
  {
    id: "palestra-socorro-acioli",
    grupo: "Sábado, 12 de dezembro · Casa de Cultura",
    titulo: "Palestra com Socorro Acioli",
    quando: "17h30",
  },
  {
    id: "oficina-redacao",
    grupo: "Sábado, 12 de dezembro · Oficinas no Colégio Estadual Almino Afonso",
    titulo: "Oficina Dissertar: da ideia ao texto",
    quando: "9h",
    detalhe: "Professor Lucas Vinícius",
  },
  {
    id: "oficina-leitura",
    grupo: "Sábado, 12 de dezembro · Oficinas no Colégio Estadual Almino Afonso",
    titulo: "Oficina de estratégias de leitura e contação de histórias",
    quando: "10h30",
    detalhe: "BALE (UERN) · para professores e mediadores",
  },
  {
    id: "oficina-poesia",
    grupo: "Sábado, 12 de dezembro · Oficinas no Colégio Estadual Almino Afonso",
    titulo: "Oficina de poesia",
    quando: "14h",
    detalhe: "Manoel Cavalcante",
  },
  {
    id: "oficina-desenho",
    grupo: "Sábado, 12 de dezembro · Oficinas no Colégio Estadual Almino Afonso",
    titulo: "Oficina de desenho criativo",
    quando: "15h30",
    detalhe: "Carlos Careca · para crianças atípicas",
  },
  {
    id: "concurso-redacao",
    grupo: "Domingo, 13 de dezembro · Colégio Estadual Almino Afonso",
    titulo: "Concurso de redação",
    quando: "9h",
    // Prazo do edital (item 7.2, já com a prorrogação): inscrições até 21 de novembro de 2026. Antes era 7/11.
    inscricoesAte: "2026-11-21T23:59:59-03:00",
  },
];

// Convidados em destaque na página inicial e nos dados estruturados para buscadores.
// `bio`: mini biografia do cartão. `tema`: tema da palestra, quando houver.
export const destaques: {
  nome: string;
  papel: string;
  bio: string;
  atividade: string;
  tema?: string;
  quando: string;
  local: string;
}[] = [
  {
    nome: "Bráulio Bessa",
    papel: "Poeta",
    bio: "Cordelista de Alto Santo (CE) que levou a poesia nordestina a todo o Brasil pela TV Globo.",
    atividade: "Palestra de abertura",
    tema: temaBraulio,
    quando: "Sexta, 11 de dezembro, 17h30",
    local: "Mirante do Canto",
  },
  {
    nome: "Socorro Acioli",
    papel: "Escritora",
    bio: "Jornalista de Fortaleza (CE), autora de A cabeça do santo e vencedora do Prêmio Jabuti.",
    atividade: "Palestra de encerramento",
    tema: temaSocorro,
    quando: "Sábado, 12 de dezembro, 17h30",
    local: "Casa de Cultura",
  },
  {
    nome: "Antônio Francisco",
    papel: "Poeta",
    bio: "Cordelista de Mossoró (RN), ocupa a cadeira de Patativa do Assaré na Academia Brasileira de Literatura de Cordel.",
    atividade: "Sarau Poético Cosme Lemos e painel “Povo, natureza e poesia”",
    quando: "Sábado, 12 de dezembro: painel às 16h15 e sarau às 20h",
    local: "Casa de Cultura e Coreto",
  },
];
