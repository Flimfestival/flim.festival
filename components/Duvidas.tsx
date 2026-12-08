import { evento } from "@/lib/evento";
import { lancamento } from "@/lib/lancamento";

const perguntas = [
  {
    pergunta: "A participação é gratuita?",
    resposta:
      "Sim. Todas as atividades são gratuitas. Para a abertura, com palestra de Bráulio Bessa, pede-se a contribuição de 2 kg de alimentos.",
  },
  {
    pergunta: "As vagas são limitadas?",
    resposta:
      "Sim. A abertura tem 1.000 vagas, cada painel e a mesa redonda na Casa de Cultura têm 110 e cada oficina tem 25. As vagas são preenchidas por ordem de inscrição, e o formulário mostra quantas ainda restam.",
  },
  {
    pergunta: "Haverá certificado de participação?",
    resposta:
      "Sim. Participantes inscritos nas oficinas e nos painéis receberão certificado, conforme a frequência registrada.",
  },
  {
    pergunta: "Escolas podem inscrever turmas?",
    resposta:
      "Sim. Cada estudante precisa de uma inscrição própria, com o nome da escola e o ano escolar. A escola ou o responsável pode preencher o formulário pelo estudante.",
  },
  {
    pergunta: "Sou autor. Posso lançar meu livro no FLIM?",
    resposta: lancamento.inscricoesAbertas
      ? `Sim. São ${lancamento.vagasAutores} vagas para autores, preenchidas por ordem de inscrição, e cada autor tem ${lancamento.minutosPorAutor} minutos para lançar quantos livros quiser. Inscreva cada obra na página Lançamento de livros (www.festivalflim.com.br/lancamento-de-livros), sempre com o mesmo e-mail. Os lançamentos acontecem no dia 12 de dezembro, na Casa de Cultura de Martins, e a organização entra em contato para confirmar a participação e alinhar horário e formato.`
      : `As inscrições para o lançamento de livros deste ano estão encerradas. Os autores inscritos lançam suas obras no dia 12 de dezembro, na Casa de Cultura de Martins, com ${lancamento.minutosPorAutor} minutos para cada um, e a organização entra em contato com eles para alinhar horário e formato.`,
  },
  {
    pergunta: "Como emitir a segunda via do comprovante de inscrição?",
    resposta:
      "Na página Comprovante (www.festivalflim.com.br/comprovante), informe o nome completo e a data de nascimento do participante, como foram preenchidos na inscrição. Para menores de 18 anos, informe também o CPF do responsável legal.",
  },
  {
    pergunta: "Quem pode participar?",
    resposta:
      "Estudantes e visitantes: famílias, professores, bibliotecários, escritores e toda a comunidade de Martins e região. Abertura, painéis, palestra e oficinas são abertos a todos; só o concurso de redação é exclusivo para estudantes das escolas de Martins.",
  },
];

export default function Duvidas() {
  return (
    <section id="duvidas" className="section section-tint">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow eyebrow-blue">Dúvidas frequentes</p>
          <h2>Perguntas e respostas</h2>
          <p className="intro">
            Não encontrou o que procurava? Escreva para{" "}
            <a href={`mailto:${evento.emailContato}`}>{evento.emailContato}</a>.
          </p>
        </div>
        <div className="faq">
          {perguntas.map((item) => (
            <details key={item.pergunta}>
              <summary>{item.pergunta}</summary>
              <p>{item.resposta}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
