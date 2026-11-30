import type { Metadata } from "next";
import Link from "next/link";
import { Cormorant_Garamond } from "next/font/google";
import Banner from "./Banner";
import Cabecalho from "./Cabecalho";
import FaixaCategorias from "./FaixaCategorias";
import Destaques from "./Destaques";
import { linkWhatsApp, site } from "./site-dados";
import "./home.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--fonte-serif",
});

export const metadata: Metadata = {
  title: "Ateliê MG Artes | Brindes e combos de festas em 3D",
  description:
    "Peças personalizadas feitas com carinho: brindes, combos, decoração e lembrancinhas em 3D para a sua festa.",
};

export default function Home() {
  return (
    <div className={`site ${serif.variable}`} id="topo">
      <Cabecalho />

      <main>
        <Banner />
        <FaixaCategorias />
        <Destaques />

        <section id="sobre" className="secao">
          <h2>Sobre nós</h2>
          <p>{site.sobre}</p>
        </section>

        <section id="contato" className="secao">
          <h2>Contato</h2>
          <p>Fale com a gente para pedir um orçamento ou tirar dúvidas.</p>
          <ul className="contato-lista">
            <li>
              <a
                href={linkWhatsApp("Olá! Vim pelo site.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`}>E-mail</a>
            </li>
            <li>
              <a
                href={`https://instagram.com/${site.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            </li>
          </ul>
        </section>
      </main>

      <footer className="rodape-site">
        <p>© {site.nome}</p>
        <Link href="/entrar">Área restrita</Link>
      </footer>
    </div>
  );
}
