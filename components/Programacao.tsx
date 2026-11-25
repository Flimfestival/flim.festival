import { Fragment } from "react";
import Link from "next/link";
import { evento } from "@/lib/evento";
import { lancamento } from "@/lib/lancamento";
import { categoriasRedacao, concursoDesenho, dias, mesaRedonda, oficinas } from "@/lib/programacao";

// As oficinas acontecem no sábado (12/12), ao mesmo tempo que os painéis: aparecem logo depois desse dia.
const DIA_DAS_OFICINAS = "dia-12";

function Oficinas() {
  return (
    <article id="oficinas" className="dia">
      <header className="dia-cabecalho">
        <p className="dia-data">{oficinas.data}</p>
        <h2>{oficinas.titulo}</h2>
        <p className="dia-local">{oficinas.local}</p>
      </header>
      <ol className="agenda">
        {oficinas.itens.map((oficina) => (
          <li key={oficina.titulo}>
            <span className="agenda-hora">{oficina.horario}</span>
            <div>
              <h3>{oficina.titulo}</h3>
              <p>Responsáveis: {oficina.responsaveis}</p>
              {oficina.publico && <p>Público: {oficina.publico}</p>}
            </div>
          </li>
        ))}
      </ol>
      <div className="dia-notas">
        <p>{oficinas.nota}</p>
      </div>
    </article>
  );
}

export default function Programacao() {
  return (
    <section className="section section-tint">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow eyebrow-green">Programação</p>
          <h1>Três dias de literatura na Serra de Martins</h1>
          <p className="intro">
            11, 12 e 13 de dezembro. Os horários indicam o início das atividades. As marcadas com
            “Com inscrição” pedem inscrição prévia pelo formulário, e algumas têm vagas limitadas.
          </p>
        </div>

        <nav className="dias-nav" aria-label="Partes da programação">
          {dias.map((dia) => (
            <Fragment key={dia.id}>
              <a href={`#${dia.id}`}>{dia.data.split(", ")[1]}</a>
              {dia.id === DIA_DAS_OFICINAS && <a href="#oficinas">Oficinas</a>}
            </Fragment>
          ))}
          <a href="#mesa-redonda">Mesa redonda</a>
          <a href="#concurso-desenho">Concurso de desenho</a>
        </nav>

        {dias.map((dia) => (
          <Fragment key={dia.id}>
            <article id={dia.id} className="dia">
              <header className="dia-cabecalho">
                <p className="dia-data">{dia.data}</p>
                <h2>{dia.titulo}</h2>
                <p className="dia-local">{dia.local}</p>
              </header>
              <ol className="agenda">
                {dia.itens.map((item) => (
                  <li key={item.horario + item.titulo}>
                    <span className="agenda-hora">{item.horario}</span>
                    <div>
                      <h3>
                        {item.titulo}
                        {item.comInscricao && <span className="selo-inscricao">Com inscrição</span>}
                      </h3>
                      {item.detalhes?.map((detalhe) => (
                        <p key={detalhe}>{detalhe}</p>
                      ))}
                    </div>
                  </li>
                ))}
              </ol>
              {dia.notas && (
                <div className="dia-notas">
                  {dia.notas.map((nota) => (
                    <p key={nota}>{nota}</p>
                  ))}
                </div>
              )}
              {dia.id === "dia-12" &&
                (lancamento.inscricoesAbertas ? (
                  <p className="dia-chamada">
                    <strong>Lançamento de livros:</strong> autores podem inscrever suas obras para o momento de
                    lançamento, na Casa de Cultura. São {lancamento.vagasAutores} vagas para autores, com{" "}
                    {lancamento.minutosPorAutor} minutos para cada um lançar quantos livros quiser.{" "}
                    <Link href="/lancamento-de-livros">Inscreva seu livro</Link>.
                  </p>
                ) : (
                  <p className="dia-chamada">
                    <strong>Lançamento de livros:</strong> os autores inscritos lançam suas obras na Casa de
                    Cultura, com {lancamento.minutosPorAutor} minutos para cada um. As inscrições estão encerradas.
                  </p>
                ))}
              {dia.id === "dia-13" && (
                <div className="tabela-rolagem">
                  <table className="tabela">
                    <caption>Categorias do concurso de redação</caption>
                    <thead>
                      <tr>
                        <th scope="col">Participantes</th>
                        <th scope="col">Gênero textual</th>
                      </tr>
                    </thead>
                    <tbody>
                      {categoriasRedacao.map((categoria) => (
                        <tr key={categoria.participantes}>
                          <td>{categoria.participantes}</td>
                          <td>{categoria.genero}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="edital-link">
                    Inscrições encerradas em 21 de novembro, prazo da{" "}
                    <a href={evento.retificacaoEdital} target="_blank" rel="noopener">
                      retificação do edital (PDF)
                    </a>
                    . Regras, prêmios e datas no{" "}
                    <a href={evento.edital} target="_blank" rel="noopener">
                      edital do concurso de redação (PDF)
                    </a>
                    .
                  </p>
                </div>
              )}
            </article>
            {dia.id === DIA_DAS_OFICINAS && <Oficinas />}
          </Fragment>
        ))}

        <article id="mesa-redonda" className="dia">
          <header className="dia-cabecalho">
            <p className="dia-data">Mesa redonda · Sábado, 12 de dezembro, 15h15 · Casa de Cultura</p>
            <h2>{mesaRedonda.titulo}</h2>
            <p className="dia-local">{mesaRedonda.subtitulo}</p>
          </header>
          <p className="dia-resumo">{mesaRedonda.resumo}</p>
          <dl className="ficha">
            <div>
              <dt>Mediação</dt>
              <dd>{mesaRedonda.mediacao}</dd>
            </div>
            <div>
              <dt>Debatedoras</dt>
              <dd>
                {mesaRedonda.debatedoras.map((debatedora) => (
                  <span key={debatedora} className="ficha-linha">
                    {debatedora}
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt>Organização</dt>
              <dd>{mesaRedonda.organizacao}</dd>
            </div>
            <div>
              <dt>Duração</dt>
              <dd>{mesaRedonda.duracao}</dd>
            </div>
            <div>
              <dt>Roteiro</dt>
              <dd>
                {mesaRedonda.roteiro.map((etapa) => (
                  <span key={etapa} className="ficha-linha">
                    {etapa}
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt>Quando</dt>
              <dd>{mesaRedonda.quando}.</dd>
            </div>
            <div>
              <dt>Inscrição</dt>
              <dd>
                {mesaRedonda.vagas} <Link href="/inscricao">Inscreva-se</Link>.
              </dd>
            </div>
          </dl>
        </article>

        <article id="concurso-desenho" className="dia">
          <header className="dia-cabecalho">
            <p className="dia-data">Premiação em 12 de dezembro</p>
            <h2>Concurso de desenho</h2>
          </header>
          <dl className="ficha">
            <div>
              <dt>Público</dt>
              <dd>{concursoDesenho.publico}</dd>
            </div>
            <div>
              <dt>Inscrição</dt>
              <dd>{concursoDesenho.inscricao}</dd>
            </div>
            <div>
              <dt>Premiação</dt>
              <dd>{concursoDesenho.premio}</dd>
            </div>
            <div>
              <dt>Exposição</dt>
              <dd>{concursoDesenho.exposicao}</dd>
            </div>
            <div>
              <dt>Quando</dt>
              <dd>{concursoDesenho.quando}</dd>
            </div>
          </dl>
        </article>
      </div>
    </section>
  );
}
