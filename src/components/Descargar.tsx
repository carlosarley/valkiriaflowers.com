import { Download } from 'lucide-react';
import type { Lang } from '@/i18n/config';
import { UI } from '@/i18n/textos';

/** Descarga del catálogo PDF generado por scripts/generar-catalogo.py. */
export default function Descargar({ l, variante = 'linea', className = '' }: { l: Lang; variante?: 'linea' | 'crema' | 'bosque'; className?: string }) {
  return (
    <a href={`/catalogo/valkiria-flowers-catalog-${l}.pdf`} download className={`btn btn-${variante} ${className}`}>
      <Download /> {UI.descargar[l]}
    </a>
  );
}
