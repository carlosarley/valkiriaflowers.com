# Valkiria Flowers (rediseño de jardincolombiasas.com)

Next.js 16 con export estático para **Hostinger** (sin Vercel). Concepto **"Ala de pétalos"**: las fotos se
abren en abanico como un ala (hero), la ruta de vuelo Bogotá → Panamá, Aruba, Curazao y Estados Unidos se
dibuja con el scroll, y "La belleza de cada temporada" avanza de lado. Verde bosque + rojo rosa + crema.

## Idiomas
Inglés es el principal (raíz `/`); español en `/es/`. Rutas: `/`, `/bouquets/`, `/products/`, `/about/` y
`/es/`, `/es/bouquets/`, `/es/productos/`, `/es/quienes-somos/`. Cada página declara hreflang y el sitemap
también. Textos en `src/i18n/textos.ts` (todo como `{ en, es }`); rutas y anclas en `src/i18n/config.ts`.
**Agregar un idioma:** sumarlo a `IDIOMAS` y `RUTAS` en config.ts, completar cada texto en textos.ts (TypeScript
marca los que falten) y crear `src/app/(xx)/xx/` copiando las carpetas de `(es)/es/`.
Cada idioma tiene su layout raíz (para `<html lang>`); la 404 es `src/app/global-not-found.tsx`.

## Comandos
    npm install
    npm run dev          # http://localhost:3000
    npm run empaquetar   # compila y crea valkiriaflowers-sitio.zip

## Subir a Hostinger
1. hPanel → Sitios web → valkiriaflowers.com → Administrador de archivos → `public_html`.
2. Sube `valkiriaflowers-sitio.zip` y dale clic derecho → Extraer (directo en `public_html`).
3. Borra el .zip del servidor. Listo (incluye `.htaccess` con HTTPS, caché y página 404).

## Pendiente
- Explicarle a Carlos cómo enseñarle al cliente a cambiar imágenes y textos (pedido el 2026-11-20).
- Redirección 301 de jardincolombiasas.com → valkiriaflowers.com cuando se cambie el dominio.

## Hecho
- Logo definitivo (bouquet en línea fina): original en `logo-valkiria-original.jpeg`; versiones en
  `public/img/logo-valkiria*.webp` y `ramo-logo*.webp`, ícono y `og.jpg` generados a partir de él.
- Teléfonos: principal +57 320 823 3636 (todos los botones), segunda línea +57 318 265 8926 (pie de página).
- Redes y correo: los mismos de Jardín Colombia (confirmado).
