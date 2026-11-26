# Preguntas para Valkiria Flowers

Texto listo para copiar y mandar por WhatsApp. Con estas respuestas se activan solas varias secciones
nuevas de la página (hoy están listas pero ocultas para no mostrar datos inventados).

---

Hola, para terminar la nueva página necesito estos datos. Lo que no tengan, déjenlo en blanco:

**1. Preguntas frecuentes para importadores**
- ¿Cuál es el pedido mínimo? (en bouquets, cajas o dólares)
- ¿Cuánto tarda un envío a cada destino? (Estados Unidos, Panamá, Aruba, Curazao)
- ¿Qué formas de pago aceptan? (transferencia internacional, anticipo, crédito…)
- ¿Con qué Incoterms trabajan? (FOB, CIF, FCA…) ¿Desde qué aeropuerto despachan?
- ¿Algo más que los clientes siempre pregunten?

**2. Ficha técnica de los bouquets** (si es igual para todos, basta una vez)
- Largo del tallo (por ejemplo, 40 o 50 cm)
- Tipo de capuchón o empaque (transparente, con logo, kraft…)
- ¿Cuántos bouquets van por caja?
- ¿Cuántas cajas van por pallet?

**3. Fechas límite para pedir cada temporada**
¿Con cuántos días de anticipación hay que pedir para San Valentín, Día de la Mujer, Día de la Madre,
Día del Orgullo, Halloween, Acción de Gracias y Navidad?

**4. Certificados**
¿Tienen registro ICA, certificado fitosanitario u otro sello? Si sí, nombre y una foto o PDF de cada uno.

**5. Opiniones de clientes**
¿Algún cliente (floristería, supermercado) acepta dar una opinión corta? Necesito: el texto,
su nombre, la empresa (opcional) y el país. Siempre con su permiso.

**6. Google** (cuando la página esté publicada)
- ¿Tienen cuenta de Google Analytics? Si no, la creo con su correo.
- ¿Tienen ficha de Google Business (Google Maps)? Si no, la creamos juntos.

**7. Fotos**
Si tienen las fotos originales de los bouquets en alta resolución, mándenmelas para que se vean más
nítidas al ampliarlas.

¡Gracias!

---

## Dónde va cada respuesta (para Carlos)

Todo se llena en `src/i18n/cliente.ts`:

| Respuesta | Campo |
|---|---|
| 1 | `faqExtra` (pregunta y respuesta en inglés y español) |
| 2 | `fichas` (por id de bouquet: `premium`, `romance`, `blue`…) |
| 3 | `anticipacionDias` (índice 0 = San Valentín … 6 = Navidad) |
| 4 | `certificados` (imagen en `public/img/certificados/`) |
| 5 | `testimonios` |
| 6 | `googleAnalyticsId` y `googleVerificacion` (ver GUIA-GOOGLE.md) |
| 7 | reemplazar `public/img/bq-*.webp` y volver a correr `npm run empaquetar` |
