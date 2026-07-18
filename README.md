# Estudio Jurídico · Mendoza — Prototipo v1 (React)

Demo del sitio para la reunión de validación F3, convertida del boceto a un proyecto React + Vite.

## Cómo correrlo

```bash
npm install
npm run dev
```

Abrir la URL que indica Vite (por defecto http://localhost:5173).

Para generar la versión estática de producción: `npm run build` (queda en `dist/`).

## Panel «Decisiones F3»

Abajo a la derecha hay un panel flotante para alternar en vivo, frente al cliente, las tres decisiones pendientes del brief:

1. **Apertura «tres frases»** vs. versión clásica con el texto original del cliente.
2. **Texto reescrito** vs. texto original en "Quiénes somos".
3. **Solapa Publicaciones** visible u oculta (decisión pendiente #7).

El panel se puede cerrar para mostrar el sitio limpio.

## Notas

- Los datos entre corchetes (`[X horas hábiles]`, `[gratuita / de $X]`, etc.) son placeholders que debe aportar el estudio — están marcados visualmente igual que en el boceto.
- El envío del formulario está simulado (backend fuera de alcance de la v1).
- Las fotos son placeholders: la sesión con fotos propias está pendiente; no se usan fotos de banco.
- El contenido (áreas, pasos, publicaciones) vive en `src/data.js` para editarlo sin tocar componentes.
- Paleta negro + camel y tipografías Cormorant Garamond / Archivo, según el boceto. El logo del cliente se mantiene sin modificaciones (brief §04).
