// Next 16 (export estático) guarda los datos de precarga en subcarpetas
//   blog/opiniones-y-resenas/__next.blog/opiniones-y-resenas/__PAGE__.txt
// pero el navegador los pide "aplanados" con puntos:
//   blog/opiniones-y-resenas/__next.blog.opiniones-y-resenas.__PAGE__.txt
// En un hosting estático eso da 404 y se pierde la navegación instantánea.
// Este script crea la copia aplanada de cada archivo.
import fs from 'node:fs';
import path from 'node:path';

const raiz = ['dist', 'out'].map((d) => path.resolve(d)).find((d) => fs.existsSync(path.join(d, 'index.html')));
if (!raiz) {
  console.log('aplanar-rsc: no hay export estático, nada que hacer.');
  process.exit(0);
}

let copias = 0;

function recorrer(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const ruta = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === '_next') continue;
      if (e.name.startsWith('__next.')) aplanar(dir, ruta, e.name);
      else recorrer(ruta);
    }
  }
}

/** Copia cada archivo dentro de una carpeta "__next.*" a su nombre con puntos, junto a la carpeta. */
function aplanar(base, carpeta, prefijo) {
  for (const e of fs.readdirSync(carpeta, { withFileTypes: true })) {
    const ruta = path.join(carpeta, e.name);
    const nombre = `${prefijo}.${e.name}`;
    if (e.isDirectory()) aplanar(base, ruta, nombre);
    else {
      const destino = path.join(base, nombre);
      if (!fs.existsSync(destino)) {
        fs.copyFileSync(ruta, destino);
        copias++;
      }
    }
  }
}

recorrer(raiz);
console.log(`aplanar-rsc: ${copias} archivos de precarga listos en ${path.basename(raiz)}/`);
