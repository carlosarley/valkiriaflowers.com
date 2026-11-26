import type { Metadata } from 'next';
import { Figtree, Fraunces } from 'next/font/google';
import '../globals.css';
import './catalogo.css';

// Layout aparte (sin menú ni pie) para la página que se imprime como catálogo PDF.
const serif = Fraunces({ subsets: ['latin'], axes: ['SOFT', 'WONK', 'opsz'], style: ['normal', 'italic'], variable: '--font-serif', display: 'block' });
const body = Figtree({ subsets: ['latin'], variable: '--font-body', display: 'block' });

export const metadata: Metadata = {
  title: 'Valkiria Flowers · Catalog',
  robots: { index: false, follow: false },
};

export default function LayoutCatalogo({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${body.variable}`}>
      <body className="catalogo-body">{children}</body>
    </html>
  );
}
