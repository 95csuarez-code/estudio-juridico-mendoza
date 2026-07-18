import { PASOS } from '../data';

export default function Proceso() {
  return (
    <section id="proceso" className="seccion seccion--clara">
      <div className="contenedor">
        <p className="eyebrow">Cómo trabajamos</p>
        <h2 className="titulo-seccion" style={{ maxWidth: 640 }}>
          Cuatro pasos, sin vueltas.
        </h2>
        <div className="proceso__grid">
          {PASOS.map((paso) => (
            <div key={paso.num} className="paso">
              <span className="paso__num">{paso.num}</span>
              <h3 className="paso__titulo">{paso.titulo}</h3>
              <p className="paso__detalle">{paso.detalle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
