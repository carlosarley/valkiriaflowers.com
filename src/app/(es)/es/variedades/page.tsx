import type { Metadata } from 'next';
import { metaPagina } from '@/components/Raiz';
import Variedades from '@/vistas/Variedades';

export const metadata: Metadata = metaPagina('variedades', 'es');

export default function Pagina() {
  return <Variedades l="es" />;
}
