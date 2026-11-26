// Todos los textos del sitio en cada idioma. Fuentes: jardincolombiasas.com (español) y el catálogo
// "Catálogo Jardín Colombia Inglés 2026" (inglés). No inventar cifras, clientes ni destinos.
// Al agregar un idioma en config.ts, TypeScript marcará aquí cada texto que falte traducir.
import type { T } from './config';

export const UI = {
  saltar: { en: 'Skip to content', es: 'Saltar al contenido' },
  pedirWhatsApp: { en: 'Order on WhatsApp', es: 'Pedir por WhatsApp' },
  escribenos: { en: 'Message us on WhatsApp', es: 'Escríbenos por WhatsApp' },
  abrirMenu: { en: 'Open menu', es: 'Abrir menú' },
  cerrarMenu: { en: 'Close menu', es: 'Cerrar menú' },
  idioma: { en: 'Language', es: 'Idioma' },
  verMas: { en: 'Learn more', es: 'Ver más' },
  inicio: { en: 'Home', es: 'Inicio' },
  explora: { en: 'Explore', es: 'Explora' },
  floreceAqui: { en: 'Bloom here', es: 'Florece aquí' },
  derechos: { en: 'All rights reserved.', es: 'Todos los derechos reservados.' },
  hechoPor: { en: 'Made by', es: 'Hecho por' },
  lemaPie: { en: 'The beauty of every season', es: 'La belleza de cada temporada' },
  descPie: {
    en: 'Colombian flowers for the world: ready-to-display bouquets, seasonal collections and custom export arrangements.',
    es: 'Flores colombianas para el mundo: bouquets listos para exhibir, colecciones de temporada y arreglos de exportación a la medida.',
  },
  ciudad: { en: 'Bogotá, Colombia', es: 'Bogotá, Colombia' },
  descargar: { en: 'Download catalog (PDF)', es: 'Descargar catálogo (PDF)' },
  msgGeneral: { en: 'Hi Valkiria Flowers, I would like more information', es: 'Hola Valkiria Flowers, quiero información' },
} satisfies Record<string, T>;

export const NAV: { pagina: 'inicio' | 'variedades' | 'bouquets' | 'productos' | 'nosotros'; label: T }[] = [
  { pagina: 'inicio', label: { en: 'Home', es: 'Inicio' } },
  { pagina: 'variedades', label: { en: 'Varieties', es: 'Variedades' } },
  { pagina: 'bouquets', label: { en: 'Bouquets', es: 'Bouquets' } },
  { pagina: 'productos', label: { en: 'Export', es: 'Exportación' } },
  { pagina: 'nosotros', label: { en: 'About us', es: 'Quiénes somos' } },
];

export const META = {
  sitio: {
    titulo: { en: 'Valkiria Flowers | Colombian flowers for the world', es: 'Valkiria Flowers | Flores colombianas para el mundo' },
    desc: {
      en: 'Over 10 years exporting Colombian flowers and bouquets to the USA, Panama, Aruba and Curaçao. Ready-to-display bouquets, seasonal collections and custom export arrangements.',
      es: 'Más de 10 años exportando flores y bouquets colombianos a Estados Unidos, Panamá, Aruba y Curazao. Bouquets listos para exhibir, colecciones de temporada y arreglos de exportación a la medida.',
    },
  },
  variedades: {
    titulo: { en: 'Flower varieties', es: 'Variedades de flores' },
    desc: {
      en: 'Over 100 Colombian flower varieties for export: roses, carnations, pompons, hydrangeas, lilies, tropical flowers, fillers and foliage.',
      es: 'Más de 100 variedades de flores colombianas para exportación: rosas, claveles, pompones, hortensias, lirios, flores tropicales, rellenos y follajes.',
    },
  },
  bouquets: {
    titulo: { en: 'Bouquet collection', es: 'Colección de bouquets' },
    desc: {
      en: 'Twelve ready-to-display bouquets with their exact stem recipes, seasonal collections and custom export arrangements from Colombia.',
      es: 'Doce bouquets listos para exhibir con su receta de tallos, colecciones de temporada y arreglos de exportación a la medida.',
    },
  },
  productos: {
    titulo: { en: 'Export', es: 'Exportación' },
    desc: {
      en: 'How we export Colombian flowers to the USA, Panama, Aruba and Curaçao: selection, packing and shipping, seasonal collections and export plants.',
      es: 'Cómo exportamos flores colombianas a Estados Unidos, Panamá, Aruba y Curazao: selección, empaque y envío, colecciones de temporada y plantas de exportación.',
    },
  },
  privacidad: {
    titulo: { en: 'Privacy policy', es: 'Política de privacidad' },
    desc: {
      en: 'How Valkiria Flowers handles personal data on this website, under Colombian Law 1581 of 2012.',
      es: 'Cómo Valkiria Flowers trata los datos personales en este sitio, conforme a la Ley 1581 de 2012.',
    },
  },
  nosotros: {
    titulo: { en: 'About us', es: 'Quiénes somos' },
    desc: {
      en: 'A family initiative that grew into 10+ years of exporting fresh flowers and bouquets from Colombia to florists, supermarkets and floral design companies.',
      es: '10 años produciendo, empacando y exportando flores frescas y bouquets desde Colombia para floristerías, supermercados y organizadores de eventos.',
    },
  },
} satisfies Record<string, Record<string, T>>;

export const INICIO = {
  titulo: { en: 'Colombian flowers that fly around the world.', es: 'Flores colombianas que vuelan al mundo.' },
  tituloAcento: { en: 'fly', es: 'vuelan' },
  bajada: {
    en: 'Flowers that inspire, quality that transcends borders. We care for every detail, from the farm to packing and shipping.',
    es: 'Calidad, frescura y pasión floral para el mercado nacional e internacional. Cuidamos cada detalle, desde el cultivo hasta el empaque y el envío.',
  },
  salidas: { en: 'Next departures to', es: 'Próximas salidas a' },
  cta1: { en: 'Request a quote', es: 'Pide tu bouquet' },
  cta1Msg: { en: 'Hi Valkiria Flowers, I would like a quote for bouquets', es: 'Hola Valkiria Flowers, quiero pedir un bouquet de temporada' },
  cta2: { en: 'See the bouquets', es: 'Ver bouquets' },
  rutaTitulo: { en: 'From our farms', es: 'De nuestros cultivos' },
  rutaAcento: { en: 'to four destinations.', es: 'a cuatro países.' },
  rutaTexto: {
    en: 'We export to the USA, Panama, Aruba and Curaçao with high standards of quality, packaging and logistics, so every box arrives fresh.',
    es: 'Exportamos flores a Curazao, Aruba, Panamá y Estados Unidos con altos estándares de calidad, empaque y logística, para que lleguen frescas a cada destino.',
  },
  rutaCta: { en: 'How we export', es: 'Cómo exportamos' },
  rutaCta2: { en: 'Export quote', es: 'Cotizar exportación' },
  rutaMsg: { en: 'Hi Valkiria Flowers, I would like an export quote', es: 'Hola Valkiria Flowers, quiero cotizar flores de exportación' },
  procesoTitulo: { en: 'From our farms to', es: 'De nuestros cultivos' },
  procesoAcento: { en: 'your shelves.', es: 'a tus vitrinas.' },
  procesoTexto: {
    en: 'Every shipment follows the same care, from harvest to packaging, so the flowers arrive fresh at every destination.',
    es: 'Cada envío sigue el mismo cuidado, desde la cosecha hasta el empaque, para que las flores lleguen frescas a cada destino.',
  },
  bqTitulo: { en: 'Ready-to-display', es: 'Bouquets listos' },
  bqAcento: { en: 'bouquets.', es: 'para exhibir.' },
  bqTexto: {
    en: 'Twelve recipes for florists and supermarkets, every stem counted.',
    es: 'Doce recetas para floristerías y supermercados, cada tallo contado.',
  },
  bqCta: { en: 'See the 12 bouquets', es: 'Ver los 12 bouquets' },
  tempTitulo: { en: 'The beauty of', es: 'La belleza de' },
  tempAcento: { en: 'every season.', es: 'cada temporada.' },
  tempTexto: {
    en: 'Collections designed around the dates celebrated in each destination market, from Valentine’s Day to Christmas.',
    es: 'Colecciones pensadas para las fechas que se celebran en cada mercado de destino, de San Valentín a Navidad.',
  },
  tempPedir: { en: 'Order', es: 'Pedir' },
  decadaTitulo: { en: 'Clients who trust us,', es: 'Clientes que confían,' },
  decadaAcento: { en: 'flowers that deliver.', es: 'flores que cumplen.' },
  decadaTexto: {
    en: 'Our clients’ satisfaction is our greatest achievement. Over 10 years we have built relationships based on trust, quality and punctuality.',
    es: 'La satisfacción de nuestros clientes es nuestro mayor logro. En estos 10 años hemos construido relaciones basadas en la confianza, la calidad y el cumplimiento.',
  },
  anios: { en: 'years of experience', es: 'años de experiencia' },
  clientes: [
    { en: 'Florists', es: 'Floristerías' },
    { en: 'Supermarkets', es: 'Supermercados' },
    { en: 'Floral design companies', es: 'Empresas de diseño floral' },
  ],
  historia: { en: 'Our story', es: 'Nuestra historia' },
  cierreTitulo: { en: 'Your next shipment', es: 'Tu próximo envío' },
  cierreAcento: { en: 'starts here.', es: 'empieza aquí.' },
  cierreTexto: {
    en: 'Message us on WhatsApp: we will help you choose the right bouquets and seasonal collections for your market.',
    es: 'Escríbenos por WhatsApp: te ayudamos a elegir los bouquets y las colecciones de temporada para tu mercado.',
  },
  cierreMsg: { en: 'Hi Valkiria Flowers, I would like an export quote', es: 'Hola Valkiria Flowers, quiero cotizar una exportación' },
} satisfies Record<string, T | T[]>;

export const PROCESO_INICIO: { t: T; d: T; img: string; alt: T }[] = [
  {
    t: { en: 'Selection', es: 'Selección' },
    d: { en: 'Careful selection and preparation of every flower.', es: 'Selección y preparación cuidadosa de cada flor.' },
    img: '/img/invernadero.webp',
    alt: { en: 'Selecting fresh flowers in the greenhouse', es: 'Selección de flores frescas en el invernadero' },
  },
  {
    t: { en: 'Packing', es: 'Empaque' },
    d: { en: 'Proper protection to preserve freshness and quality.', es: 'Protección adecuada para conservar frescura y calidad.' },
    img: '/img/medida-5.webp',
    alt: { en: 'Bouquets packed and ready for export', es: 'Bouquets empacados y listos para exportar' },
  },
  {
    t: { en: 'Shipping', es: 'Envío' },
    d: { en: 'Efficient logistics for safe, on-time delivery.', es: 'Logística eficiente para una entrega segura y oportuna.' },
    img: '/img/export-aeropuerto.webp',
    alt: { en: 'Boxes of flowers ready to be loaded on a plane', es: 'Cajas de flores listas para cargar en un avión' },
  },
];

export const TEMPORADAS: { nombre: T; mes: T; img: string; paleta: T; colores: string[] }[] = [
  {
    nombre: { en: 'Valentine’s Day', es: 'San Valentín' },
    mes: { en: 'February', es: 'Febrero' },
    img: '/img/temporada-san-valentin.webp',
    paleta: {
      en: 'Deep red, fuchsia and pink express passion and romance: roses, carnations and lilies with touches of soft green or white.',
      es: 'Rojo profundo, fucsia y rosa expresan pasión y romance: rosas, claveles y lirios con toques de verde suave o blanco.',
    },
    colores: ['#9b1b30', '#d6246e', '#f4a6c0'],
  },
  {
    nombre: { en: 'Women’s Day', es: 'Día de la Mujer' },
    mes: { en: 'March', es: 'Marzo' },
    img: '/img/temporada-mujer.webp',
    paleta: {
      en: 'Yellow, orange and soft pink for gratitude and energy: sunflowers, alstroemerias and pastel roses.',
      es: 'Amarillo, naranja y rosa suave para la gratitud y la energía: girasoles, astromelias y rosas pastel.',
    },
    colores: ['#f2c12e', '#f08a24', '#f6c1c7'],
  },
  {
    nombre: { en: 'Mother’s Day', es: 'Día de la Madre' },
    mes: { en: 'May', es: 'Mayo' },
    img: '/img/temporada-madre.webp',
    paleta: {
      en: 'Pink, lilac and white evoke tenderness and serenity: roses, hydrangeas and daisies.',
      es: 'Rosa, lila y blanco evocan ternura y serenidad: rosas, hortensias y margaritas.',
    },
    colores: ['#f3a6b8', '#b9a3d6', '#f7f3ee'],
  },
  {
    nombre: { en: 'Pride Day', es: 'Día del Orgullo' },
    mes: { en: 'June', es: 'Junio' },
    img: '/img/temporada-orgullo.webp',
    paleta: {
      en: 'Rainbow-inspired arrangements that celebrate freedom, joy and inclusion.',
      es: 'Arreglos inspirados en el arcoíris que celebran la libertad, la alegría y la inclusión.',
    },
    colores: ['#e63946', '#f4a261', '#2a9d8f', '#5a4fcf'],
  },
  {
    nombre: { en: 'Halloween', es: 'Halloween' },
    mes: { en: 'October', es: 'Octubre' },
    img: '/img/temporada-halloween.webp',
    paleta: {
      en: 'Orange, black and purple: orange chrysanthemums and gerberas with dark foliage.',
      es: 'Naranja, negro y morado: crisantemos y gerberas naranjas con follaje oscuro.',
    },
    colores: ['#f07b1a', '#1d1a1f', '#6b3fa0'],
  },
  {
    nombre: { en: 'Thanksgiving', es: 'Acción de Gracias' },
    mes: { en: 'November', es: 'Noviembre' },
    img: '/img/temporada-gracias.webp',
    paleta: {
      en: 'Earthy, golden and copper tones with dried flowers, natural greenery and rustic accents.',
      es: 'Tonos tierra, dorados y cobre con flores secas, follaje natural y detalles rústicos.',
    },
    colores: ['#b5651d', '#d4a017', '#7a4b2a'],
  },
  {
    nombre: { en: 'Christmas', es: 'Navidad' },
    mes: { en: 'December', es: 'Diciembre' },
    img: '/img/temporada-navidad.webp',
    paleta: {
      en: 'Classic red, green and gold, paired with white and silver: rich red flowers and pine branches.',
      es: 'El clásico rojo, verde y dorado, con blanco y plata: flores rojas intensas y ramas de pino.',
    },
    colores: ['#b3122e', '#1f6b3a', '#d4af37'],
  },
];

export const DESTINOS: { clave: 'panama' | 'aruba' | 'curazao' | 'usa'; pais: T; ciudad: T; lado: 'izq' | 'der'; postal: string }[] = [
  { clave: 'panama', pais: { en: 'Panama', es: 'Panamá' }, ciudad: { en: 'Panama City', es: 'Ciudad de Panamá' }, lado: 'izq', postal: '/img/postal-panama.webp' },
  { clave: 'aruba', pais: { en: 'Aruba', es: 'Aruba' }, ciudad: { en: 'Oranjestad', es: 'Oranjestad' }, lado: 'izq', postal: '/img/postal-aruba.webp' },
  { clave: 'curazao', pais: { en: 'Curaçao', es: 'Curazao' }, ciudad: { en: 'Willemstad', es: 'Willemstad' }, lado: 'der', postal: '/img/postal-curazao.webp' },
  { clave: 'usa', pais: { en: 'USA', es: 'Estados Unidos' }, ciudad: { en: 'Miami', es: 'Miami' }, lado: 'der', postal: '/img/postal-usa.webp' },
];
export const ORIGEN = { ciudad: { en: 'Bogotá', es: 'Bogotá' } as T };

// ---------- Bouquets del catálogo ----------
const F: Record<string, T> = {
  sunflowers: { en: 'Sunflowers', es: 'Girasoles' },
  asters: { en: 'Asters or Solidago', es: 'Áster o solidago' },
  coculus: { en: 'Coculus', es: 'Cóculus' },
  pompoms: { en: 'Pompoms', es: 'Pompones' },
  miniCarnationsOr: { en: 'Mini Carnations or Carnations', es: 'Miniclaveles o claveles' },
  cremons: { en: 'Cremons', es: 'Cremones' },
  carnationsOr: { en: 'Carnations or Mini Carnations', es: 'Claveles o miniclaveles' },
  yellowRoses: { en: 'Yellow Roses', es: 'Rosas amarillas' },
  carnations: { en: 'Carnations', es: 'Claveles' },
  montecasino: { en: 'Purple Montecasino or Purple Aster', es: 'Montecasino o áster morado' },
  gypsophila: { en: 'Gypsophila', es: 'Gypsophila' },
  blueHydrangea: { en: 'Blue Hydrangea', es: 'Hortensia azul' },
  coloredRoses: { en: 'Colored Roses', es: 'Rosas de colores' },
  ruscus: { en: 'Ruscus', es: 'Ruscus' },
  solidagos: { en: 'Solidagos', es: 'Solidagos' },
  gerberas: { en: 'Gerberas', es: 'Gerberas' },
  roses: { en: 'Roses', es: 'Rosas' },
  snapdragons: { en: 'Snapdragons', es: 'Perritos (snapdragon)' },
  purpleAsters: { en: 'Purple Asters', es: 'Áster morado' },
  pinkRoses: { en: 'Pink Roses', es: 'Rosas rosadas' },
  hypericum: { en: 'Hypericum', es: 'Hypericum' },
  miniCarnations: { en: 'Mini Carnations', es: 'Miniclaveles' },
  whiteAlstro: { en: 'White Alstroemerias', es: 'Astromelias blancas' },
  whiteAsters: { en: 'White Asters', es: 'Áster blanco' },
  greenHydrangeas: { en: 'Mini Green Hydrangeas', es: 'Minihortensias verdes' },
  purpleDianthus: { en: 'Purple Dianthus', es: 'Dianthus morado' },
  orangeRoses: { en: 'Orange Roses', es: 'Rosas naranjas' },
  miniRoses: { en: 'Mini Roses', es: 'Minirosas' },
  delphiniums: { en: 'Delphiniums', es: 'Delphinium' },
  blueEryngium: { en: 'Blue Eryngium', es: 'Eryngium azul' },
  whitePompoms: { en: 'White Pompoms', es: 'Pompones blancos' },
  ferns: { en: 'Ferns', es: 'Helechos' },
};

export type Bouquet = { id: string; nombre: string; img: string; tono: string; receta: [number, T][] };

export const BOUQUETS: Bouquet[] = [
  { id: 'luxury-sunflower', nombre: 'Luxury BQ', tono: '#f6c443', img: '/img/bq-luxury-sunflower.webp', receta: [[3, F.sunflowers], [3, F.asters], [3, F.coculus], [5, F.pompoms], [3, F.miniCarnationsOr]] },
  { id: 'luxury-cremon', nombre: 'Luxury BQ · Cremon', tono: '#f2d65b', img: '/img/bq-luxury-cremon.webp', receta: [[3, F.cremons], [5, F.pompoms], [3, F.asters], [3, F.coculus], [3, F.carnationsOr]] },
  { id: 'autumn', nombre: 'Autumn BQ', tono: '#e7a64a', img: '/img/bq-autumn.webp', receta: [[3, F.yellowRoses], [5, F.pompoms], [3, F.carnations], [1, F.montecasino], [1, F.gypsophila], [2, F.coculus]] },
  { id: 'spring', nombre: 'Spring BQ', tono: '#9fb7e3', img: '/img/bq-spring.webp', receta: [[1, F.blueHydrangea], [3, F.coloredRoses], [3, F.carnations], [5, F.pompoms], [3, F.ruscus], [2, F.solidagos]] },
  { id: 'sunflower', nombre: 'Sunflower BQ', tono: '#f4b41a', img: '/img/bq-sunflower.webp', receta: [[3, F.sunflowers], [5, F.pompoms], [2, F.ruscus], [2, F.solidagos]] },
  { id: 'gerbera', nombre: 'Gerbera BQ', tono: '#e2405e', img: '/img/bq-gerbera.webp', receta: [[3, F.gerberas], [3, F.roses], [2, F.ruscus], [2, F.gypsophila]] },
  { id: 'pompon', nombre: 'Pompon BQ', tono: '#e9d36a', img: '/img/bq-pompon.webp', receta: [[2, F.cremons], [10, F.pompoms], [3, F.ruscus]] },
  { id: 'all-day', nombre: 'All Day BQ', tono: '#f1a83a', img: '/img/bq-all-day.webp', receta: [[3, F.sunflowers], [2, F.snapdragons], [2, F.gerberas], [3, F.solidagos], [2, F.purpleAsters], [5, F.pompoms]] },
  { id: 'romance', nombre: 'Romance BQ', tono: '#f0a3b4', img: '/img/bq-romance.webp', receta: [[3, F.pinkRoses], [3, F.hypericum], [3, F.miniCarnations], [3, F.gypsophila], [3, F.coculus]] },
  { id: 'love', nombre: 'Love BQ', tono: '#d98ab8', img: '/img/bq-love.webp', receta: [[3, F.roses], [2, F.whiteAlstro], [3, F.pompoms], [3, F.whiteAsters], [3, F.coculus], [3, F.miniCarnations]] },
  { id: 'premium', nombre: 'Premium BQ', tono: '#f39a3d', img: '/img/bq-premium.webp', receta: [[3, F.greenHydrangeas], [3, F.sunflowers], [3, F.purpleDianthus], [5, F.orangeRoses], [3, F.carnations], [5, F.solidagos], [2, F.miniRoses]] },
  { id: 'blue', nombre: 'Blue BQ', tono: '#5b7fd6', img: '/img/bq-blue.webp', receta: [[5, F.yellowRoses], [3, F.delphiniums], [1, F.blueEryngium], [3, F.whitePompoms], [3, F.ferns]] },
];

export const BOUQUETS_PAGINA = {
  etiqueta: { en: 'Bouquet collection', es: 'Colección de bouquets' },
  titulo: { en: 'Twelve bouquets, every stem counted.', es: 'Doce bouquets, cada tallo contado.' },
  acento: { en: 'stem', es: 'tallo' },
  bajada: {
    en: 'Ready-to-display bouquets for florists, supermarkets and floral designers. Each recipe lists the exact stems, so you know what arrives in every sleeve.',
    es: 'Bouquets listos para exhibir para floristerías, supermercados y diseñadores florales. Cada receta muestra los tallos exactos, para que sepas qué llega en cada capuchón.',
  },
  tallos: { en: 'stems', es: 'tallos' },
  receta: { en: 'Recipe', es: 'Receta' },
  pedir: { en: 'Ask for this bouquet', es: 'Pedir este bouquet' },
  msg: { en: 'Hi Valkiria Flowers, I am interested in the', es: 'Hola Valkiria Flowers, me interesa el' },
  medidaEtiqueta: { en: 'Custom export arrangements', es: 'Arreglos de exportación a la medida' },
  medidaTitulo: { en: 'Designed for', es: 'Diseñados para' },
  medidaAcento: { en: 'your market.', es: 'tu mercado.' },
  medidaTexto: {
    en: 'We create floral compositions tailored to each client — from modern and classic styles to tropical-inspired designs that match market trends.',
    es: 'Creamos composiciones florales a la medida de cada cliente: desde estilos modernos y clásicos hasta diseños tropicales que siguen las tendencias del mercado.',
  },
  medidaCta: { en: 'Design my arrangement', es: 'Diseñar mi arreglo' },
  medidaMsg: { en: 'Hi Valkiria Flowers, I would like a custom export arrangement', es: 'Hola Valkiria Flowers, quiero un arreglo de exportación a la medida' },
  tempEtiqueta: { en: 'Seasonal color guide', es: 'Guía de color por temporada' },
  tempTitulo: { en: 'Every date has', es: 'Cada fecha tiene' },
  tempAcento: { en: 'its palette.', es: 'su paleta.' },
} satisfies Record<string, T>;

export const COMPROMISO: { t: T; d: T }[] = [
  {
    t: { en: 'Certified quality', es: 'Calidad certificada' },
    d: { en: 'Every flower is carefully selected from harvest to packaging.', es: 'Cada flor se selecciona con cuidado, desde la cosecha hasta el empaque.' },
  },
  {
    t: { en: 'Efficient international delivery', es: 'Entrega internacional eficiente' },
    d: { en: 'Freshness guaranteed at every destination.', es: 'Frescura garantizada en cada destino.' },
  },
  {
    t: { en: 'Personalized attention', es: 'Atención personalizada' },
    d: { en: 'We understand each client’s needs and adapt our products to their standards.', es: 'Entendemos lo que necesita cada cliente y adaptamos nuestros productos a sus estándares.' },
  },
];

export const PRODUCTOS = {
  titulo: { en: 'Export with Colombian essence.', es: 'Exportación con esencia colombiana.' },
  acento: { en: 'essence', es: 'esencia' },
  bajada: {
    en: 'We export flowers with high standards of quality, packaging and logistics, guaranteeing freshness and excellence at every destination: the USA, Panama, Aruba and Curaçao.',
    es: 'Exportamos flores con altos estándares de calidad, empaque y logística, garantizando frescura y excelencia en cada destino: Estados Unidos, Panamá, Aruba y Curazao.',
  },
  mapaTitulo: { en: 'Four destinations,', es: 'Cuatro destinos,' },
  mapaAcento: { en: 'one standard.', es: 'un mismo estándar.' },
  mapaTexto: {
    en: 'Over the years we have built strong business relationships with several countries and Caribbean islands.',
    es: 'Con los años hemos construido relaciones comerciales sólidas con varios países e islas del Caribe.',
  },
  procesoTitulo: { en: 'How every', es: 'Así viaja' },
  procesoAcento: { en: 'shipment travels.', es: 'cada envío.' },
  compromiso: { en: 'Our commitment', es: 'Nuestro compromiso' },
  expBouquets: { en: 'Seasonal collections for export', es: 'Colecciones de temporada para exportación' },
  expBouquetsTexto: {
    en: 'Each collection follows the dates celebrated in our destination markets.',
    es: 'Cada colección sigue las fechas que se celebran en nuestros mercados de destino.',
  },
  plaTitulo: { en: 'Seasonal plants', es: 'Plantas de temporada' },
  plaAcento: { en: 'for export.', es: 'para exportación.' },
  plaTexto: {
    en: 'Poinsettias and succulents, selected and packed for international shipping.',
    es: 'Poinsetias y suculentas, seleccionadas y empacadas para envío internacional.',
  },
  expCta: { en: 'Request an export quote', es: 'Cotizar exportación' },
  expMsg: { en: 'Hi Valkiria Flowers, I would like an export quote', es: 'Hola Valkiria Flowers, quiero cotizar flores para exportación' },
} satisfies Record<string, T>;

export const PROCESO_EXPORT: { t: T; d: T }[] = [
    { t: { en: 'Selection', es: 'Selección' }, d: { en: 'Careful selection and preparation of every flower.', es: 'Selección y preparación cuidadosa de cada flor.' } },
    { t: { en: 'Packing', es: 'Empaque' }, d: { en: 'Proper protection to preserve freshness and quality.', es: 'Protección adecuada para conservar frescura y calidad.' } },
    { t: { en: 'Shipping', es: 'Envío' }, d: { en: 'Efficient logistics for safe, on-time delivery.', es: 'Logística eficiente para una entrega segura y oportuna.' } },
];

type Foto = { src: string; alt: T; w: number; h: number; nombre?: T };

export const PLANTAS: Foto[] = [
  { src: '/img/planta-ponsetias.webp', alt: { en: 'Greenhouse of red poinsettias', es: 'Invernadero de poinsetias rojas' }, w: 900, h: 1200, nombre: { en: 'Poinsettias', es: 'Poinsetias' } },
  { src: '/img/planta-suculentas.webp', alt: { en: 'Box of succulents', es: 'Caja de suculentas' }, w: 900, h: 1200, nombre: { en: 'Succulents', es: 'Suculentas' } },
];

export const MEDIDA: Foto[] = Array.from({ length: 6 }, (_, i) => ({
  src: `/img/medida-${i + 1}.webp`,
  alt: { en: 'Custom export arrangement', es: 'Arreglo de exportación a la medida' },
  w: 316,
  h: 504,
}));

export const NOSOTROS = {
  etiqueta: { en: 'About us', es: '¿Quiénes somos?' },
  titulo: { en: 'We export the natural beauty of our land.', es: 'Exportamos la belleza natural de nuestra tierra.' },
  acento: { en: 'beauty', es: 'belleza' },
  bajada: {
    en: 'We specialize in the production, packaging and export of fresh flowers and bouquet arrangements, with the passion and dedication that represent Colombia and the highest quality in every shipment.',
    es: 'Nos especializamos en la producción, el empaque y la exportación de flores frescas y bouquets, con la pasión y dedicación que caracteriza a Colombia y la más alta calidad en cada envío.',
  },
  fotoAlt: { en: 'Member of the Valkiria Flowers team', es: 'Integrante del equipo de Valkiria Flowers' },
  anios: { en: 'years of flowers', es: 'años celebrando flores' },
  historiaEtiqueta: { en: 'Our export story', es: 'Nuestra historia' },
  historiaTitulo: { en: 'From a family initiative', es: 'De una iniciativa familiar' },
  historiaAcento: { en: 'to international markets.', es: 'al mercado internacional.' },
  historia1: {
    en: 'For over 10 years we have been growing in the international market with one vision: sharing the beauty and freshness of Colombian flowers with the world.',
    es: 'Durante más de 10 años hemos crecido en el mercado internacional con una visión: compartir la belleza y la frescura de las flores colombianas con el mundo.',
  },
  historia2: {
    en: 'What began as a family initiative creating floral arrangements for local events soon evolved into exporting bouquets and cut flowers for florists, supermarkets and floral design companies.',
    es: 'Lo que empezó como una iniciativa familiar de arreglos florales para eventos locales pronto se convirtió en la exportación de bouquets y flores de corte para floristerías, supermercados y empresas de diseño floral.',
  },
  historia3: {
    en: 'Over the years we have expanded our network of clients and destinations, building strong relationships with several countries and Caribbean islands, thanks to our commitment to quality, punctuality and personalized attention.',
    es: 'Con los años ampliamos nuestra red de clientes y destinos, con relaciones sólidas con varios países e islas del Caribe, gracias a nuestro compromiso con la calidad, la puntualidad y la atención personalizada.',
  },
  genteEtiqueta: { en: 'Our people', es: 'Nuestra gente' },
  genteTitulo: { en: 'Farms that inspire,', es: 'Cultivos que inspiran,' },
  genteAcento: { en: 'clients who trust us.', es: 'clientes que confían.' },
  genteAlt: { en: 'Our team and clients at fairs, farms and events', es: 'El equipo y los clientes en ferias, cultivos y eventos' },
  cta: { en: 'Talk to us', es: 'Habla con nosotros' },
  ctaMsg: { en: 'Hi Valkiria Flowers, I would like to know more about your products', es: 'Hola Valkiria Flowers, quiero conocer sus productos' },
} satisfies Record<string, T>;

export const NO_ENCONTRADA = {
  titulo: { en: 'This flower', es: 'Esta flor' },
  acento: { en: 'flew away.', es: 'voló lejos.' },
  texto: { en: 'The page you are looking for does not exist.', es: 'La página que buscas no existe.' },
  boton: { en: 'Back home', es: 'Ir al inicio' },
} satisfies Record<string, T>;
