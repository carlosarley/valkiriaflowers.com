# Guía de Google para Valkiria Flowers (después de publicar)

Todo es gratis. Hazlo con la cuenta de Google del cliente (o crea una para la empresa) para que él
sea el dueño.

## 1. Google Search Console (que Google encuentre la página)
1. Entra a https://search.google.com/search-console y elige **Agregar propiedad → Prefijo de URL**.
2. Escribe `https://valkiriaflowers.com/`.
3. Método de verificación: **Etiqueta HTML**. Google muestra algo como
   `<meta name="google-site-verification" content="ABC123..." />`.
4. Copia SOLO el valor de `content` (ABC123...) y pégalo en `src/i18n/cliente.ts` → `googleVerificacion`.
5. Corre `npm run empaquetar`, sube el zip a Hostinger y vuelve a Search Console → **Verificar**.
6. En el menú **Sitemaps**, agrega `sitemap.xml` y dale **Enviar**. Ya incluye inglés y español.

## 2. Google Analytics 4 (saber de qué países visitan)
1. Entra a https://analytics.google.com → **Administrar → Crear propiedad** "Valkiria Flowers".
2. Zona horaria Colombia, moneda USD. Elige **Web** y escribe `valkiriaflowers.com`.
3. Copia el **ID de medición** (empieza por `G-`).
4. Pégalo en `src/i18n/cliente.ts` → `googleAnalyticsId`.
5. `npm run empaquetar` y sube a Hostinger. Desde ese momento aparece el aviso de cookies y
   la analítica solo se activa si el visitante acepta (Ley 1581).

## 3. Google Business (aparecer en Google Maps)
1. Entra a https://business.google.com → **Agregar empresa**.
2. Nombre: Valkiria Flowers. Categoría: **Mayorista de flores** (o "Exportador").
3. Si no reciben clientes en un local, elige **no** mostrar dirección y pon como zona de servicio
   Bogotá / Colombia.
4. Teléfono: +57 318 265 8926. Sitio web: https://valkiriaflowers.com/
5. Google pedirá verificar (video, llamada o carta). Sigue los pasos que muestre.
6. Sube fotos de bouquets y del empaque, y el logo.

## 4. Dominio viejo
Cuando valkiriaflowers.com esté arriba, conviene que jardincolombiasas.com redirija (301) al nuevo
dominio para no perder lo ganado en Google. Se hace en Hostinger: Dominios → Redirigir.
