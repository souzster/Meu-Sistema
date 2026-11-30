import Image from "next/image";
import { categorias, linkWhatsApp } from "./site-dados";

export default function FaixaCategorias() {
  return (
    <section className="categorias-faixa" aria-label="Categorias">
      <ul>
        {categorias.map((c) => {
          const interno = Boolean(c.destino);
          const href =
            c.destino ?? linkWhatsApp(`Olá! Quero saber sobre ${c.nome}.`);
          return (
            <li key={c.nome}>
              <a
                href={href}
                {...(interno
                  ? {}
                  : { target: "_blank", rel: "noopener noreferrer" })}
              >
                <Image src={c.imagem} alt="" width={262} height={262} />
                <span>{c.nome}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
