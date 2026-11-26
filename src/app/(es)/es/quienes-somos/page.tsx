import type { Metadata } from 'next';
import { metaPagina } from '@/components/Raiz';
import Nosotros from '@/vistas/Nosotros';

export const metadata: Metadata = metaPagina('nosotros', 'es');

export default function Pagina() {
  return <Nosotros l="es" />;
}
