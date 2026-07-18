import { useState } from 'react';
import { POSTS, FILTROS } from '../data';

export default function Publicaciones() {
  const [filtro, setFiltro] = useState('todas');
  const visibles = filtro === 'todas' ? POSTS : POSTS.filter((p) => p.clave === filtro);

  return (
    <section id="publicaciones" className="seccion seccion--crema-alt">
      <div className="contenedor">
        <div className="pubs__cabecera">
          <div>
            <p className="eyebrow">Publicaciones</p>
            <h2 className="titulo-seccion">Lo que conviene saber antes de que pase.</h2>
          </div>
          <div className="pubs__filtros">
            {FILTROS.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setFiltro(f.key)}
                className={`filtro${f.key === filtro ? ' filtro--activo' : ''}`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="pubs__grid">
          {visibles.map((post) => (
            <article key={post.titulo} className="post">
              <div className="placeholder-foto post__imagen">imagen 16:9 · pendiente</div>
              <div className="post__cuerpo">
                <span className="post__area">{post.area}</span>
                <h3 className="post__titulo">{post.titulo}</h3>
                <p className="post__copete">{post.copete}</p>
                <a href="#contacto" className="post__link">
                  Leer publicación →
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="nota-interna" style={{ margin: '28px 0 0' }}>
          Solapa condicional: entra a la v1 solo si el estudio define quién escribe y
          con qué frecuencia (decisión pendiente #7).
        </p>
      </div>
    </section>
  );
}
