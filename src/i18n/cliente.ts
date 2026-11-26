// =====================================================================================
// DATOS QUE DEBE CONFIRMAR EL CLIENTE (ver PREGUNTAS-PARA-EL-CLIENTE.md)
// Cada sección del sitio aparece sola cuando su dato está lleno; vacía, no se muestra.
// Nunca llenar con datos supuestos.
// =====================================================================================
import type { T } from './config';

export type FichaTecnica = {
  /** Largo del tallo, ej. "50 cm". */
  tallo?: string;
  /** Tipo de capuchón / empaque, ej. { en: 'Clear sleeve with logo', es: 'Capuchón transparente con logo' }. */
  capuchon?: T;
  /** Bouquets por caja. */
  porCaja?: number;
  /** Cajas por pallet. */
  cajasPallet?: number;
};

export const CLIENTE = {
  /** Preguntas frecuentes extra para importadores (pedido mínimo, tránsito, pagos, Incoterms…). */
  faqExtra: [] as { p: T; r: T }[],

  /** Ficha técnica por bouquet (clave = id del bouquet: 'premium', 'romance', 'blue'…). */
  fichas: {} as Record<string, FichaTecnica>,

  /** Días de anticipación para pedir cada temporada (clave = índice 0..6 de TEMPORADAS). */
  anticipacionDias: {} as Partial<Record<number, number>>,

  /** Certificados reales (ICA, fitosanitario, etc.). La imagen va en public/img/certificados/. */
  certificados: [] as { nombre: string; detalle: T; img?: string }[],

  /** Opiniones reales de clientes en destino (con su permiso). */
  testimonios: [] as { texto: T; nombre: string; empresa?: string; pais: T }[],

  /** ID de Google Analytics 4 (G-XXXXXXX). Vacío = sin analítica ni aviso de cookies. */
  googleAnalyticsId: '',

  /** Código de verificación de Google Search Console (solo el contenido del meta tag). */
  googleVerificacion: '',
};
