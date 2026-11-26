import type { Metadata } from 'next';
import { metaPagina } from '@/components/Raiz';
import Inicio from '@/vistas/Inicio';

export const metadata: Metadata = metaPagina('inicio', 'es');

export default function Pagina() {
  return <Inicio l="es" />;
}
