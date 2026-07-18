export default function Header({ verPublicaciones }) {
  return (
    <div className="header">
      <div className="contenedor header__inner">
        <a href="#inicio" className="header__marca">
          <span className="header__nombre">ESTUDIO JURÍDICO</span>
          <span className="header__bajada">MENDOZA · NOMBRE A DEFINIR</span>
        </a>
        <nav className="header__nav">
          <a href="#areas" className="header__link">Áreas</a>
          <a href="#estudio" className="header__link">El estudio</a>
          <a href="#proceso" className="header__link">Cómo trabajamos</a>
          {verPublicaciones && (
            <a href="#publicaciones" className="header__link">Publicaciones</a>
          )}
          <a href="#contacto" className="btn btn--nav">Consultar ahora</a>
        </nav>
      </div>
    </div>
  );
}
