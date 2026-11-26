export const SITE = {
  url: 'https://valkiriaflowers.com',
  nombre: 'Valkiria Flowers',
  // Número único (el del catálogo). El 320 se quitó por pedido del cliente (2026-11-20).
  whatsapp: '573182658926',
  telefono: '+57 318 265 8926',
  // Mismas redes y correo de Jardín Colombia (confirmado por Carlos el 2026-11-20).
  correo: 'servicioalcliente@jardincolombiasas.com',
  instagram: 'https://www.instagram.com/jardin_colombia/',
  instagramUsuario: '@jardin_colombia',
};

export function wa(texto?: string) {
  const base = `https://wa.me/${SITE.whatsapp}`;
  return texto ? `${base}?text=${encodeURIComponent(texto)}` : base;
}
