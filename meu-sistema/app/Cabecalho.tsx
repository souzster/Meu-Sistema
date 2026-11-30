import Image from "next/image";
import Link from "next/link";
import { linkWhatsApp, site } from "./site-dados";

export default function Cabecalho() {
  return (
    <header className="cabecalho">
      <div className="cabecalho-interno">
        <a className="cabecalho-logo" href="#topo">
          <Image
            src="/home/logo.png"
            alt={`${site.nome}, início`}
            width={330}
            height={285}
            priority
          />
        </a>

        <nav className="menu" aria-label="Menu principal">
          <a href="#topo">Início</a>
          <a href="#destaques">Loja</a>
          <a href="#sobre">Sobre nós</a>
          <a href="#contato">Contato</a>
        </nav>

        <div className="cabecalho-icones">
          <a
            href={linkWhatsApp("Olá! Quero fazer um pedido.")}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Fazer pedido pelo WhatsApp"
          >
            <svg
              viewBox="0 0 24 24"
              width="26"
              height="26"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="9" cy="20" r="1.4" />
              <circle cx="18" cy="20" r="1.4" />
              <path d="M2.5 3.5h2.7l2.2 11.2a1.5 1.5 0 0 0 1.5 1.2h8.2a1.5 1.5 0 0 0 1.5-1.1L20.5 8H6.1" />
            </svg>
          </a>

          <Link href="/entrar" aria-label="Área restrita">
            <svg
              viewBox="0 0 24 24"
              width="26"
              height="26"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9.5" />
              <circle cx="12" cy="10" r="3.2" />
              <path d="M5.8 18.6c1.4-2.6 3.6-3.8 6.2-3.8s4.8 1.2 6.2 3.8" />
            </svg>
          </Link>
        </div>
      </div>
    </header>
  );
}
