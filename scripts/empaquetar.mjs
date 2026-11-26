// Empaqueta dist/ en valkiriaflowers-sitio.zip para subirlo a Hostinger (Administrador de archivos → public_html → Extraer).
// Usa el "tar" que trae Windows 10/11: genera rutas con "/" (Compress-Archive usa "\" y rompe en Linux).
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const zip = path.resolve('valkiriaflowers-sitio.zip');
if (!fs.existsSync(path.join(dist, 'index.html'))) {
  console.error('No existe dist/index.html. Corre primero: npm run build');
  process.exit(1);
}
fs.rmSync(zip, { force: true });
// En Windows se usa el tar del sistema (el de Git Bash no sabe crear .zip).
const tar = process.platform === 'win32' ? path.join(process.env.SystemRoot || 'C:/Windows', 'System32', 'tar.exe') : 'tar';
execFileSync(tar, ['-a', '-c', '-f', path.join('..', path.basename(zip)), '.'], { cwd: dist, stdio: 'inherit' });
const mb = (fs.statSync(zip).size / 1024 / 1024).toFixed(1);
console.log(`Listo: ${path.basename(zip)} (${mb} MB). Súbelo a public_html en Hostinger y extráelo ahí.`);
