// Prévia da Clínica Âmbar (projeto-conceito) no card do portfólio, montada em código
// a partir do hero desenhado no Figma. Foto: Unsplash (uso livre).
export function ConceptPreview() {
  return (
    <div className="cp cp--ambar" aria-hidden="true">
      <span className="cp-pill">
        <b>
          <i />
          Clínica Âmbar
        </b>
        <em>Agendar</em>
      </span>
      <p className="cp-title">
        Onde <span>o seu sorriso</span>
        <br />
        ganha cuidado e confiança
      </p>
      <picture className="cp-photo">
        <source srcSet="/cases/ambar.webp" type="image/webp" />
        <img src="/cases/ambar.jpg" alt="" loading="lazy" decoding="async" />
      </picture>
    </div>
  );
}
