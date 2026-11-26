import type { Metadata, Viewport } from 'next';
import Raiz, { metaSitio, viewport as base } from '@/components/Raiz';

export const metadata: Metadata = metaSitio('en');
export const viewport: Viewport = base;

export default function LayoutEn({ children }: { children: React.ReactNode }) {
  return <Raiz l="en">{children}</Raiz>;
}
