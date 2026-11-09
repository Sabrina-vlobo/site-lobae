// Antes e depois, lado a lado com divisor fixo.
// Antes: a página de links do Instagram. Depois: o site da COTA Arquitetura (print real).
const LINKS = ["Portfólio (PDF)", "WhatsApp", "Endereço do escritório", "Instagram"];

export function BeforeAfter() {
  return (
    <figure className="ba">
      <div className="ba-before">
        <span className="tag tag--cobalto ba-tag-left">Antes</span>
        <div className="linkpage" aria-hidden="true">
          <div className="linkpage-avatar">C</div>
          <strong>@cota.arquitetura</strong>
          <span className="linkpage-bio">arquitetura e interiores · orçamento pelo direct</span>
          {LINKS.map((l) => (
            <span key={l} className="linkpage-link">
              {l}
            </span>
          ))}
        </div>
      </div>

      <div className="ba-after">
        <span className="tag ba-tag-right">Depois</span>
        <picture className="ba-shot">
          <source media="(max-width: 899px)" srcSet="/cases/cota-depois-mob.webp" type="image/webp" />
          <source media="(max-width: 899px)" srcSet="/cases/cota-depois-mob.jpg" />
          <source srcSet="/cases/cota-depois.webp" type="image/webp" />
          <img src="/cases/cota-depois.jpg" alt="Início do site da COTA Arquitetura" width={1600} height={900} loading="lazy" decoding="async" />
        </picture>
      </div>

      <div className="ba-line" aria-hidden="true" />
      <figcaption className="sr-only">
        Antes: página de links do Instagram da COTA Arquitetura, com uma lista de botões. Depois: o site da COTA, com foto,
        título e botão para agendar conversa.
      </figcaption>
    </figure>
  );
}
