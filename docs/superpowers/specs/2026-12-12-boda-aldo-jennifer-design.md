# Invitación de Boda · Aldo & Jennifer — Diseño

## Objetivo
Sitio web de invitación de una sola página para la boda de Aldo y Jennifer, visualmente fiel al sitio de referencia (`https://beamish-bonbon-c4eb16.netlify.app/`): sobre animado, tonos celestes, tipografía romántica (Great Vibes / Cormorant Garamond / Montserrat). Debe desplegarse en EasyPanel desde GitHub vía Docker.

## Datos confirmados
- Pareja: Aldo & Jennifer.
- Fecha: 16/01/2027. Cuenta regresiva hacia 2027-01-16 19:30 (-03:00).
- Ceremonia: Parroquia Virgen del Loreto, 19:30 hs.
- Recepción: Cooperativa Aviadores del Chaco, 21:00 hs, Ruta Luque, camino a San Bernardino.
  - Maps: https://maps.app.goo.gl/T3NACtSyRKBsYSPt8
- Vestimenta: Elegante (sin colores a evitar definidos).
- Confirmación WhatsApp: +595 982 779577 → https://wa.me/595982779577
- Canción: Ed Sheeran – Perfect. Reproducción automática al abrir el sobre (gesto de usuario).
- Regalo: solo mensaje "Nuestro mejor regalo es tu presencia. Solo queremos que nos acompañes y celebres con nosotros." Sin datos bancarios.
- Hospedajes: omitido.
- Fotos: placeholders skeleton (reemplazables luego).

## Stack
- Vite + React 18 + Tailwind CSS. Salida estática (`dist/`).
- Contenido en `src/wedding.config.js` (editable sin tocar componentes).
- Docker multi-stage: `node:20-alpine` build → `nginx:alpine` sirviendo en puerto 80.
- `nginx.conf` con fallback SPA, gzip y cache de assets.
- Fuentes vía Google Fonts en `index.html`.

## Secciones / componentes
1. `Envelope` — pantalla de sobre animado con "Toca para abrir"; al abrir dispara reproducción de audio.
2. `Nav` — navegación sticky (Inicio, Historia, Día, Vestimenta, Confirmación, Regalo).
3. `Hero` — nombres, fecha, lugar; imagen de fondo (skeleton hasta tener foto).
4. `Countdown` — días/horas/minutos/segundos en vivo; oculta o muestra 0 al llegar.
5. `MusicPlayer` — `<audio>` montado siempre; control flotante play/pausa; API `play()` expuesta por ref.
6. `Story` — galería de 6 `PhotoSkeleton` shimmer (o imágenes reales si se configuran).
7. `Events` — tarjetas Ceremonia y Recepción con botones de Google Maps.
8. `DressCode` — "Elegante".
9. `Rsvp` — botón WhatsApp.
10. `Gift` — mensaje de regalo.
11. `Footer` — cierre romántico.

## Comportamiento y detalles
- Cuenta regresiva calculada con `useCountdown(targetISO)`; sin dependencias externas.
- Autoplay: el click del sobre llama `audioRef.current.play()` dentro del handler (cumple política de gestos).
- Botones "copiar" solo si hay datos; en esta versión no aplican (sin banco).
- Skeletons con animación CSS `shimmer`; `PhotoSkeleton` con `data-*` para tamaños.
- Responsive: móvil reduce tipografías, nav oculta en pantallas pequeñas, grid de eventos a 1 columna.
- Accesibilidad básica: `alt`, `aria-label` en botones de control de audio y mapa.

## Medios
- `public/music/perfect.mp3` — archivo provisto por el usuario (si falta, el reproductor no reproduce; se muestra control igualmente).
- `public/photos/` — opcional; si `config.photos` está vacío se usan skeletons.

## Despliegue en EasyPanel
- Crear app desde repositorio GitHub, builder Dockerfile, puerto 80.
- Dominio personalizado y HTTPS gestionados por EasyPanel/Traefik (a cargo del usuario).
- No requiere variables de entorno.

## Fuera de alcance
- Backend, base de datos, panel de administración.
- Sección de hospedajes y datos bancarios.
- Carga/edición de fotos desde la web (se hace editando config/archivos).

## Criterios de aceptación
- `npm run build` produce `dist/` sin errores.
- El sobre se abre con animación e inicia la canción.
- La cuenta regresiva muestra el tiempo restante hasta 2027-01-16 19:30.
- Todos los enlaces (Maps, WhatsApp) funcionan.
- Build de Docker levanta nginx y sirve el sitio en el puerto 80.
- Responsive correcto en móvil y escritorio.
