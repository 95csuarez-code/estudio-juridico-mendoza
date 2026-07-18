import { useState } from 'react';

export default function Contacto() {
  const [enviado, setEnviado] = useState(false);

  const enviar = (e) => {
    e.preventDefault();
    setEnviado(true);
  };

  return (
    <section id="contacto" className="seccion">
      <div className="contenedor contacto__grid">
        <div>
          <p className="eyebrow">Contacto</p>
          <h2 className="titulo-seccion" style={{ marginBottom: 22 }}>
            Contanos qué te pasó.
          </h2>
          <p className="contacto__bajada">
            Escribinos por WhatsApp o dejanos tus datos. Te decimos si tenés caso — y
            si no lo tenés, también. Respondemos en{' '}
            <span className="dato-pendiente dato-pendiente--oscuro">
              [X horas hábiles]
            </span>
            .
          </p>
          <a
            href="https://wa.me/5492610000000"
            target="_blank"
            rel="noopener noreferrer"
            className="btn contacto__whatsapp"
          >
            WhatsApp directo <span>[nº a definir]</span>
          </a>
          <div className="contacto__datos">
            <span>
              <strong>Dirección</strong> · <code>[dirección de la oficina, Mendoza]</code>
            </span>
            <span>
              <strong>Horario</strong> · <code>[lun a vie, horario a confirmar]</code>
            </span>
          </div>
        </div>

        {enviado ? (
          <div className="form-enviado">
            <span className="form-enviado__titulo">Recibimos tu consulta.</span>
            <p className="form-enviado__texto">
              Te contactamos en{' '}
              <span className="dato-pendiente dato-pendiente--oscuro">
                [X horas hábiles]
              </span>
              . Si es urgente, escribinos por WhatsApp.
            </p>
            <button
              type="button"
              onClick={() => setEnviado(false)}
              className="btn btn--secundario form-enviado__reset"
            >
              Enviar otra consulta
            </button>
          </div>
        ) : (
          <form className="form" onSubmit={enviar}>
            <label>
              Nombre
              <input required name="nombre" autoComplete="name" />
            </label>
            <label>
              Teléfono
              <input required type="tel" name="telefono" autoComplete="tel" />
            </label>
            <label>
              ¿Qué te pasó?
              <textarea
                required
                rows={4}
                name="mensaje"
                placeholder="Contanos en pocas líneas, sin vueltas."
              />
            </label>
            <button type="submit" className="btn form__enviar">
              Enviar consulta
            </button>
            <p className="form__nota">
              Backend del formulario fuera de alcance de la v1 — envío simulado en
              este prototipo.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
