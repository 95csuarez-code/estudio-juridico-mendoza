import logo from '../assets/logo-draft.png';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="contenedor footer__inner">
        <div className="footer__logo">
          <img src={logo} alt="Logo del estudio (borrador provisto por el cliente)" />
        </div>
        <div className="footer__marca">
          <span className="footer__nombre">ESTUDIO JURÍDICO</span>
          <span className="footer__bajada">
            Estafas bancarias y digitales · Accidentes de tránsito · Seguros —
            Mendoza, Argentina
          </span>
          <span className="nota-interna" style={{ fontSize: 11, color: 'var(--gris-tenue)' }}>
            Logo del cliente: se mantiene sin modificaciones (brief §04). Paleta negro + camel.
          </span>
        </div>
        <div className="footer__meta">
          <span>Prototipo v1 · Usina — Fábrica de Ideas</span>
          <span>Nombre y dominio definitivos: pendientes de decisión del cliente</span>
          <span>Reunión de validación F3 · Julio 2026</span>
        </div>
      </div>
    </footer>
  );
}
