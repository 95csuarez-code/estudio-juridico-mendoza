const FRASES = [
  { href: '#area-estafas', num: '01', texto: '«Me estafaron por home banking.»' },
  { href: '#area-transito', num: '02', texto: '«Tuve un accidente de tránsito.»' },
  { href: '#area-seguros', num: '03', texto: '«Mi seguro no me responde.»' },
];

export default function Hero({ aperturaTresFrases }) {
  if (!aperturaTresFrases) {
    return (
      <section id="inicio" className="hero hero--clasico">
        <div className="contenedor">
          <p className="hero__kicker">Asesoramiento legal con visión estratégica</p>
          <h1 className="hero__h1">
            Somos un estudio jurídico comprometido con brindar asesoramiento legal
            estratégico, personalizado y eficiente.
          </h1>
          <p className="hero__bajada" style={{ margin: '26px auto 0', maxWidth: 560 }}>
            Excelencia profesional, ética y búsqueda constante de soluciones que
            protejan los intereses de nuestros clientes.
          </p>
          <a href="#contacto" className="btn btn--grande" style={{ marginTop: 36 }}>
            Contactar
          </a>
          <p className="nota-prototipo" style={{ margin: '44px 0 0' }}>
            Versión comparativa para la reunión de validación — texto del cliente
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="inicio" className="hero">
      <div className="contenedor">
        <p className="hero__kicker">Estafas · Accidentes de tránsito · Seguros</p>
        <div className="hero__frases">
          {FRASES.map((f) => (
            <a key={f.num} href={f.href} className="hero__frase">
              <span className="hero__num">{f.num}</span>
              <span className="hero__texto">{f.texto}</span>
            </a>
          ))}
        </div>
        <div className="hero__cierre">
          <p className="hero__bajada">
            Si te pasó algo de esto, casi siempre hay algo que hacer — y casi siempre
            hay un plazo. Contanos qué pasó y te decimos si tenés caso.
          </p>
          <div className="hero__ctas">
            <a href="#contacto" className="btn btn--grande">Contanos qué te pasó</a>
            <a href="#proceso" className="btn btn--grande btn--secundario">Cómo trabajamos</a>
          </div>
        </div>
      </div>
    </section>
  );
}
