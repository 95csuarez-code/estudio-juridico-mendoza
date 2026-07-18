import { useState } from 'react';

export default function DemoPanel({ opciones, onChange }) {
  const [abierto, setAbierto] = useState(true);

  if (!abierto) {
    return (
      <button type="button" className="btn demo-panel__toggle" onClick={() => setAbierto(true)}>
        Decisiones F3
      </button>
    );
  }

  return (
    <aside className="demo-panel" aria-label="Panel de demo">
      <button type="button" className="demo-panel__cerrar" onClick={() => setAbierto(false)}>
        cerrar ✕
      </button>
      <p className="demo-panel__titulo">Decisiones a validar (F3)</p>
      <label>
        <input
          type="checkbox"
          checked={opciones.aperturaTresFrases}
          onChange={(e) => onChange({ ...opciones, aperturaTresFrases: e.target.checked })}
        />
        Apertura «tres frases» (vs. clásica)
      </label>
      <label>
        <input
          type="checkbox"
          checked={opciones.textoReescrito}
          onChange={(e) => onChange({ ...opciones, textoReescrito: e.target.checked })}
        />
        Texto reescrito (vs. texto del cliente)
      </label>
      <label>
        <input
          type="checkbox"
          checked={opciones.mostrarPublicaciones}
          onChange={(e) => onChange({ ...opciones, mostrarPublicaciones: e.target.checked })}
        />
        Mostrar solapa Publicaciones
      </label>
    </aside>
  );
}
