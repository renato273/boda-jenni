# Invitación Boda Aldo & Jennifer — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Sitio estático de invitación de boda (una página, React) fiel al referente, desplegable en EasyPanel vía Docker.

**Architecture:** App React de una sola página compuesta por secciones. Todo el contenido vive en `src/wedding.config.js`. El diseño visual se porta como CSS propio en `src/index.css` (fuentes Google). El audio se monta una vez y se dispara al abrir el sobre. Build estático servido por nginx en Docker.

**Tech Stack:** Vite 5, React 18, Tailwind 3 (utilidades), nginx, Docker multi-stage.

**Spec:** `docs/superpowers/specs/2026-12-12-boda-aldo-jennifer-design.md`

## Global Constraints
- Idioma de la UI: español.
- Paleta: fondos `#f3f8fa`, tarjetas `#fffefd`, azul `#6797a8`, dorado `#c7ab6b`.
- Fuentes: Great Vibes, Cormorant Garamond, Montserrat (Google Fonts).
- Cuenta regresiva objetivo: `2027-01-16T19:30:00-03:00`.
- Sin backend, sin variables de entorno, puerto 80.
- Contenido editable únicamente en `src/wedding.config.js`.

---

### Task 1: Scaffolding del proyecto
**Files:** Create `package.json`, `vite.config.js`, `tailwind.config.js`, `postcss.config.js`, `index.html`, `.gitignore`, `.dockerignore`.
- [ ] Crear `package.json` con scripts dev/build/preview y deps (react 18, vite 5, tailwind 3, plugin-react, postcss, autoprefixer).
- [ ] `index.html` con `<link>` a Google Fonts y `<div id="root">`.
- [ ] Configs de Vite/Tailwind/PostCSS.
- [ ] Verify: `npm install` && `npm run build` (tras completar Task 2).

### Task 2: Configuración de contenido
**Files:** Create `src/wedding.config.js`.
- [ ] Exportar `wedding` con: couple (Aldo/Jennifer), date (iso/display/place), verse, ceremony (Parroquia Virgen del Loreto 19:30 + maps), reception (Cooperativa Aviadores del Chaco 21:00 + maps), dressCode (Elegante), rsvp (wa.me/595982779577), gift (mensaje), song (Perfect/Ed Sheeran, src `/music/perfect.mp3`, youtube), photos `[]`, galleryCaptions (6 frases).
- [ ] Interfaces usadas por todos los componentes.

### Task 3: Hook de cuenta regresiva
**Files:** Create `src/hooks/useCountdown.js`.
- [ ] `useCountdown(iso)` → `{ days, hours, minutes, seconds, done }`; `setInterval` 1s; limpiar en unmount; clamp a 0.
- [ ] Verify: valores con 2-3 dígitos padding en el componente.

### Task 4: Base visual (CSS + fuente)
**Files:** Create `src/index.css`, `src/main.jsx`.
- [ ] Portar CSS del referente (sobre, hero, tarjetas, countdown, fotos, eventos, dress, rsvp, regalo, footer, player, toast, responsive) + estilos `skeleton`/shimmer.
- [ ] `main.jsx` importa `index.css` y monta `<App/>` con `StrictMode`.

### Task 5: App + Sobre + Audio
**Files:** Create `src/App.jsx`, `src/components/EnvelopeScreen.jsx`, `src/components/MusicPlayer.jsx`, `src/components/SongCard.jsx`.
- [ ] `App` mantiene `audioRef` y `unlocked`; bloquea scroll hasta abrir.
- [ ] `EnvelopeScreen` anima apertura y llama `onOpen` (que dispara `audioRef.play()` dentro del click).
- [ ] `MusicPlayer` (`forwardRef` + `useImperativeHandle`) expone `play`/`pause`, renderiza `<audio>` y panel flotante con control; `catch` silencioso si falta el mp3.
- [ ] `SongCard` muestra título/artista y botón "Escuchar".

### Task 6: Secciones de contenido
**Files:** Create `src/components/NavBar.jsx`, `Hero.jsx`, `Countdown.jsx`, `Story.jsx`, `Events.jsx`, `DressCode.jsx`, `Rsvp.jsx`, `Gift.jsx`, `PhotoSkeleton.jsx`, `Footer.jsx`.
- [ ] `NavBar` links ancla; oculta en móvil (CSS).
- [ ] `Hero` nombres/fecha/lugar con fondo skeleton.
- [ ] `Countdown` usa el hook + versículo.
- [ ] `Story` renderiza 6 `PhotoSkeleton` (o `<img>` si `config.photos` tiene entradas) con captions.
- [ ] `Events` dos tarjetas con hora/lugar/botón Maps.
- [ ] `DressCode` "Elegante".
- [ ] `Rsvp` botón WhatsApp.
- [ ] `Gift` mensaje.
- [ ] `Footer` cierre.

### Task 7: Deploy en EasyPanel
**Files:** Create `Dockerfile`, `nginx.conf`.
- [ ] Dockerfile multi-stage node:20-alpine → nginx:alpine, EXPOSE 80.
- [ ] `nginx.conf`: try_files SPA, gzip, cache de assets, escucha 80.
- [ ] Verify: `npm run build` OK; build local de Docker opcional.

## Verificación final
- [ ] `npm run build` sin errores.
- [ ] `npm run preview` revisa sobre, countdown, audio, links Maps/WhatsApp, responsive.
- [ ] Estructura Docker lista para EasyPanel (puerto 80).
