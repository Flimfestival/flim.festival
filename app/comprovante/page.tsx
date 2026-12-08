import type { Metadata } from "next";
import Link from "next/link";
import ConsultaComprovante from "@/components/ConsultaComprovante";
import Pagina from "@/components/Pagina";
import { evento } from "@/lib/evento";
import { metadadosPagina } from "@/lib/site";

export const metadata: Metadata = metadadosPagina({
  titulo: "Comprovante de inscrição",
  descricao:
    "Emissão da segunda via do comprovante de inscrição no FLIM, mediante o nome completo e a data de nascimento do participante.",
  caminho: "/comprovante",
});

export default function PaginaComprovante() {
  return (
    <Pagina>
      <div className="tiles tiles-thin" aria-hidden="true"></div>
      <section className="inscricao">
        <div className="container inscricao-conteudo">
          <div className="section-head inscricao-info">
            <p className="eyebrow eyebrow-blue">Comprovante</p>
            <h1>Baixe seu comprovante</h1>
            <p className="intro">
              Informe o nome completo e a data de nascimento do participante, exatamente como constam na
              inscrição.
            </p>
            <p className="intro">
              Caso ainda não tenha se inscrito, <Link href="/inscricao">acesse o formulário de inscrição</Link>.
              Dúvidas podem ser enviadas para{" "}
              <a href={`mailto:${evento.emailContato}`}>{evento.emailContato}</a>.
            </p>
          </div>
          <ConsultaComprovante />
        </div>
      </section>
    </Pagina>
  );
}
