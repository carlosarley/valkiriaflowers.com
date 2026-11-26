import { Plus } from 'lucide-react';
import type { Lang, T } from '@/i18n/config';
import { CLIENTE } from '@/i18n/cliente';

// Preguntas frecuentes para importadores. Las primeras usan solo datos confirmados
// (sitio y catálogo); el cliente suma las demás en src/i18n/cliente.ts (faqExtra).
const BASE: { p: T; r: T }[] = [
  {
    p: { en: 'Which countries do you export to?', es: '¿A qué países exportan?' },
    r: {
      en: 'We currently export to the USA, Panama, Aruba and Curaçao, and we are open to new destinations.',
      es: 'Hoy exportamos a Estados Unidos, Panamá, Aruba y Curazao, y estamos abiertos a nuevos destinos.',
    },
  },
  {
    p: { en: 'What products do you export?', es: '¿Qué productos exportan?' },
    r: {
      en: 'Twelve ready-to-display bouquets with fixed stem recipes, seasonal collections for international dates, custom export arrangements, and seasonal plants (poinsettias and succulents).',
      es: 'Doce bouquets listos para exhibir con receta de tallos fija, colecciones para fechas internacionales, arreglos de exportación a la medida y plantas de temporada (poinsetias y suculentas).',
    },
  },
  {
    p: { en: 'Can you design arrangements for my market?', es: '¿Pueden diseñar arreglos para mi mercado?' },
    r: {
      en: 'Yes. We create floral compositions tailored to each client, from modern and classic styles to tropical-inspired designs that follow market trends.',
      es: 'Sí. Creamos composiciones florales a la medida de cada cliente, desde estilos modernos y clásicos hasta diseños tropicales que siguen las tendencias del mercado.',
    },
  },
  {
    p: { en: 'Do you have collections for special dates?', es: '¿Tienen colecciones para fechas especiales?' },
    r: {
      en: 'Yes: Valentine’s Day, Women’s Day, Mother’s Day, Pride Day, Halloween, Thanksgiving and Christmas, each with its own color palette.',
      es: 'Sí: San Valentín, Día de la Mujer, Día de la Madre, Día del Orgullo, Halloween, Acción de Gracias y Navidad, cada una con su paleta de color.',
    },
  },
  {
    p: { en: 'Who do you work with?', es: '¿Con quién trabajan?' },
    r: {
      en: 'Florists, supermarkets and floral design companies.',
      es: 'Floristerías, supermercados y empresas de diseño floral.',
    },
  },
  {
    p: { en: 'How do I request a quote?', es: '¿Cómo pido una cotización?' },
    r: {
      en: 'Add bouquets to “My order” from the collection and send it on WhatsApp, or message us directly. Our team confirms prices and availability.',
      es: 'Agrega bouquets a “Mi pedido” desde la colección y envíalo por WhatsApp, o escríbenos directamente. Nuestro equipo confirma precios y disponibilidad.',
    },
  },
];

export default function Preguntas({ l }: { l: Lang }) {
  const items = [...BASE, ...CLIENTE.faqExtra];
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: l,
    mainEntity: items.map((x) => ({ '@type': 'Question', name: x.p[l], acceptedAnswer: { '@type': 'Answer', text: x.r[l] } })),
  };
  return (
    <section className="py-24 lg:py-32">
      <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <h2 className="titulo text-[clamp(2.3rem,5vw,4rem)] text-bosque">
          {l === 'es' ? 'Preguntas de' : 'Questions from'} <span className="acento">{l === 'es' ? 'importadores.' : 'importers.'}</span>
        </h2>
        <div className="revela-hijos">
          {items.map((x) => (
            <details key={x.p.en} className="pregunta group border-t border-bosque/15 last:border-b">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                <span className="text-lg font-semibold text-bosque">{x.p[l]}</span>
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-bosque/15 text-bosque transition-[transform,background-color,color] duration-300 ease-[var(--ease-out)] group-open:rotate-45 group-open:bg-bosque group-open:text-crema">
                  <Plus className="size-4" />
                </span>
              </summary>
              <p className="pb-6 pr-14 leading-relaxed text-piedra">{x.r[l]}</p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    </section>
  );
}
