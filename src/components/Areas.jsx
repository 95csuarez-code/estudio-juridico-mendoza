import { AREAS } from '../data';

export default function Areas() {
  return (
    <section id="areas" className="seccion seccion--oscura">
      <div className="contenedor">
        <p className="eyebrow">Áreas de trabajo</p>
        <h2 className="titulo-seccion">Tres áreas. Ninguna otra.</h2>
        <div className="areas__grid">
          {AREAS.map((area) => (
            <article key={area.id} id={area.id} className="area">
              <span className="area__num">{area.num}</span>
              <h3 className="area__titulo">{area.titulo}</h3>
              <p className="area__frase">{area.frase}</p>
              <p className="area__detalle">{area.detalle}</p>
              <p className="area__plazo">
                <span>Plazo:</span> {area.plazo}
              </p>
              <a href="#contacto" className="area__cta">
                Consultar por esta área →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
