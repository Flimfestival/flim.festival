import type { Metadata } from "next";
import Link from "next/link";
import FormularioLancamento from "@/components/FormularioLancamento";
import Pagina from "@/components/Pagina";
import { evento } from "@/lib/evento";
import { lancamento, regrasLancamento } from "@/lib/lancamento";
import { metadadosPagina } from "@/lib/site";
import { lerVagasLancamento } from "@/lib/vagas";

const abertas = lancamento.inscricoesAbertas;

export const metadata: Metadata = metadadosPagina({
  titulo: "Lançamento de livros",
  descricao: abertas ? lancamento.descricao : lancamento.descricaoEncerrada,
  caminho: "/lancamento-de-livros",
});

export default async function PaginaLancamento() {
  // Lidas a cada visita enquanto as inscrições estão abertas: a página é dinâmica por causa das vagas.
  const vagas = abertas ? await lerVagasLancamento() : null;

  return (
    <Pagina>
      <div className="tiles tiles-thin" aria-hidden="true"></div>
      <section className="inscricao">
        <div className="container inscricao-conteudo">
          <div className="section-head inscricao-info">
            <p className="eyebrow eyebrow-blue">Lançamento de livros</p>
            <h1>{abertas ? "Lance seu livro no FLIM" : "Lançamento de livros no FLIM"}</h1>
            <p className="intro">{abertas ? lancamento.descricao : lancamento.descricaoEncerrada}</p>
            <dl className="facts">
              <div>
                <dt>Data</dt>
                <dd>{lancamento.data}</dd>
              </div>
              <div>
                <dt>Local</dt>
                <dd>{lancamento.local}</dd>
              </div>
              <div>
                <dt>Vagas</dt>
                <dd>{lancamento.vagasAutores} autores</dd>
              </div>
            </dl>
            {abertas && (
              <p className="intro">
                {regrasLancamento} Inscreva um livro por vez, sempre com o mesmo e-mail.
              </p>
            )}
            {vagas !== null && (
              <p className="intro lancamento-vagas">
                {vagas === 0 ? (
                  <>
                    <strong>As {lancamento.vagasAutores} vagas para autores já foram preenchidas.</strong> Quem já
                    inscreveu um livro ainda pode incluir outros, usando o mesmo e-mail.
                  </>
                ) : (
                  <strong>
                    {vagas === 1
                      ? `Resta 1 vaga para autor, de ${lancamento.vagasAutores}.`
                      : `Restam ${vagas} vagas para autores, de ${lancamento.vagasAutores}.`}
                  </strong>
                )}
              </p>
            )}
            <p className="intro">
              Dúvidas? Escreva para <a href={`mailto:${evento.emailContato}`}>{evento.emailContato}</a>.
            </p>
          </div>
          {abertas ? (
            <FormularioLancamento />
          ) : (
            <div className="form-card confirmacao">
              <p className="eyebrow eyebrow-green">Lançamento de livros</p>
              <h2>Inscrições encerradas</h2>
              <p>{lancamento.avisoEncerramento}</p>
              <div className="actions">
                <Link href="/programacao" className="btn btn-outline">
                  Ver a programação
                </Link>
                <Link href="/" className="btn btn-outline">
                  Voltar para o site
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </Pagina>
  );
}
