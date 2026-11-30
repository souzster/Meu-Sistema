import Image from "next/image";
import { formatarReais } from "@/lib/dinheiro";
import { destaques, linkWhatsApp } from "./site-dados";

export default function Destaques() {
  return (
    <section
      id="destaques"
      className="destaques"
      aria-labelledby="destaques-titulo"
    >
      <h2 id="destaques-titulo">Destaques</h2>
      <ul className="destaques-lista">
        {destaques.map((p) => (
          <li key={p.nome} className="produto">
            <div className="produto-foto">
              <Image src={p.imagem} alt={p.alt} width={220} height={219} />
              {p.precoCentavos ? (
                <span className="produto-preco">
                  {formatarReais(p.precoCentavos)}
                </span>
              ) : null}
            </div>
            <h3>{p.nome}</h3>
            <a
              className="produto-botao"
              href={linkWhatsApp(`Olá! Quero saber mais sobre: ${p.nome}.`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver detalhes
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
