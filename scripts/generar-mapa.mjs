// Genera el mapa ilustrado de exportación (se corre una sola vez: `node scripts/generar-mapa.mjs`).
// Fuente: Natural Earth 1:50m (dominio público) vía world-atlas. Salida:
//   public/img/mapa-exportacion.svg  → la ilustración (países, retícula, rosa de los vientos)
//   src/lib/mapa.ts                   → coordenadas proyectadas de Bogotá y cada destino
import fs from 'node:fs';
import { geoGraticule, geoMercator, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import mundo from 'world-atlas/countries-50m.json' with { type: 'json' };

const ANCHO = 560;
const ALTO = 520;
const paises = feature(mundo, mundo.objects.countries);

// Región: del golfo de México y la Florida hasta Colombia.
const region = {
  type: 'Feature',
  geometry: {
    type: 'Polygon',
    // Sentido antihorario (d3 usa geometría esférica: horario sería "todo menos la región").
    coordinates: [[[-99, -3], [-99, 32], [-58, 32], [-58, -3], [-99, -3]]],
  },
};
const proyeccion = geoMercator().fitExtent([[0, 0], [ANCHO, ALTO]], region).clipExtent([[-5, -5], [ANCHO + 5, ALTO + 5]]);
const camino = geoPath(proyeccion);

const EXPORTA = { 591: 'panama', 533: 'aruba', 531: 'curazao', 840: 'usa' };
const r = (n) => Math.round(n * 10) / 10;

const capas = paises.features
  .map((f) => {
    const d = camino(f);
    if (!d) return '';
    const id = String(f.id);
    const clase = id === '170' ? 'origen' : EXPORTA[id] ? 'destino' : 'tierra';
    return `<path class="${clase}" d="${d.replace(/(\d+\.\d)\d+/g, '$1')}"/>`;
  })
  .join('');

const reticula = camino(geoGraticule().step([5, 5])()).replace(/(\d+\.\d)\d+/g, '$1');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${ANCHO} ${ALTO}">
<style>
.tierra{fill:#1d5141;stroke:#2c6552;stroke-width:.6}
.destino{fill:#f6d5d9;fill-opacity:.32;stroke:#f6d5d9;stroke-width:.9}
.origen{fill:#c8243b;fill-opacity:.55;stroke:#f6d5d9;stroke-width:1}
.reticula{fill:none;stroke:#fbf6ef;stroke-opacity:.08;stroke-width:.6;stroke-dasharray:2 4}
</style>
<path class="reticula" d="${reticula}"/>
${capas}
<g transform="translate(${ANCHO - 46} ${ALTO - 52})" fill="none" stroke="#fbf6ef" stroke-opacity=".45" stroke-width="1">
<circle r="22"/><path d="M0 -30 L5 0 L0 30 L-5 0 Z" fill="#fbf6ef" fill-opacity=".25"/><path d="M-30 0 L0 4 L30 0 L0 -4 Z"/>
<text y="-35" text-anchor="middle" fill="#fbf6ef" fill-opacity=".6" stroke="none" font-family="sans-serif" font-size="10" font-weight="700">N</text>
</g>
</svg>`;
fs.writeFileSync('public/img/mapa-exportacion.svg', svg);

const punto = (lon, lat) => {
  const [x, y] = proyeccion([lon, lat]);
  return { x: r(x), y: r(y) };
};
const datos = {
  ancho: ANCHO,
  alto: ALTO,
  origen: punto(-74.07, 4.71), // Bogotá
  destinos: {
    panama: punto(-79.52, 8.98), // Ciudad de Panamá
    aruba: punto(-70.03, 12.52), // Oranjestad
    curazao: punto(-68.93, 12.11), // Willemstad
    usa: punto(-80.19, 25.76), // Miami
  },
};
fs.writeFileSync(
  'src/lib/mapa.ts',
  `// Generado por scripts/generar-mapa.mjs: no editar a mano.\nexport const MAPA = ${JSON.stringify(datos, null, 2)} as const;\n`,
);
console.log('Mapa listo:', (svg.length / 1024).toFixed(0), 'KB', datos);
