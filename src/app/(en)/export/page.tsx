import type { Metadata } from 'next';
import { metaPagina } from '@/components/Raiz';
import Productos from '@/vistas/Productos';

export const metadata: Metadata = metaPagina('productos', 'en');

export default function Pagina() {
  return <Productos l="en" />;
}
