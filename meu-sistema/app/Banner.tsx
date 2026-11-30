import "./banner.css";

// Banner do topo do site. No computador usa a arte larga; no celular, a vertical.
// O texto alternativo da imagem funciona como título principal (h1) da página.
export default function Banner() {
  return (
    <section className="banner" aria-label="Ateliê MG Artes">
      <h1>
        <picture>
          <source
            media="(min-width: 48rem)"
            srcSet="/banner/banner-desktop.jpg"
            width={1584}
            height={656}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/banner/banner-celular.jpg"
            width={928}
            height={1152}
            alt="Ateliê MG Artes: brindes e combos de festas em 3D. Peças personalizadas feitas com carinho."
            fetchPriority="high"
          />
        </picture>
      </h1>
    </section>
  );
}
