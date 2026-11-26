import type { NextConfig } from 'next';

// Export estático (HTML plano) en dist/ para subir a Hostinger.
const enVercel = Boolean(process.env.VERCEL);

const nextConfig: NextConfig = {
  ...(process.env.NODE_ENV === 'production' ? { output: 'export' } : {}),
  // En el PC sale en dist/ (para Hostinger); en la vista previa de Vercel, la carpeta que Vercel espera.
  ...(enVercel ? {} : { distDir: 'dist' }),
  env: {
    // Vista previa en Vercel: oculta para Google (evita duplicar contenido con el sitio final).
    NEXT_PUBLIC_VISTA_PREVIA: enVercel ? '1' : '',
  },
  trailingSlash: true,
  images: { unoptimized: true },
  // 404 global: el sitio tiene un layout raíz por idioma (app/(en) y app/(es)).
  experimental: { globalNotFound: true },
};

export default nextConfig;
