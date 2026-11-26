"""Genera el catálogo PDF (inglés y español) a partir de la página /catalog-print/<idioma>/.

Uso (desde la carpeta del proyecto, después de `npm run build`):
    python scripts/generar-catalogo.py

Guarda los PDF en public/catalogo/ (para el próximo build) y en dist/catalogo/ (para el actual).
Requiere Python con Playwright (pip install playwright && playwright install chromium).
"""
import shutil
import subprocess
import sys
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

RAIZ = Path(__file__).resolve().parent.parent
DIST = RAIZ / 'dist'
PUERTO = 4477
SALIDAS = [RAIZ / 'public' / 'catalogo', DIST / 'catalogo']

if not (DIST / 'index.html').exists():
    sys.exit('No existe dist/. Corre primero: npm run build')

def comprimir(pdf: Path) -> None:
    """Chrome guarda las fotos WebP sin compresión (~30 MB). Las pasa a JPEG a 150 ppp."""
    try:
        import pymupdf
    except ImportError:
        print('  (sin PyMuPDF: el PDF queda sin comprimir; pip install pymupdf)')
        return
    doc = pymupdf.open(pdf)
    doc.rewrite_images(dpi_threshold=160, dpi_target=150, quality=78)
    temporal = pdf.with_suffix('.tmp.pdf')
    doc.save(temporal, garbage=4, deflate=True)
    doc.close()
    temporal.replace(pdf)


servidor = subprocess.Popen(
    [sys.executable, '-m', 'http.server', str(PUERTO), '-d', str(DIST)],
    stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
)
try:
    time.sleep(1.2)
    for carpeta in SALIDAS:
        carpeta.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        navegador = p.chromium.launch()
        pagina = navegador.new_page()
        for lang in ('en', 'es'):
            pagina.goto(f'http://localhost:{PUERTO}/catalog-print/{lang}/', wait_until='networkidle')
            pagina.evaluate('document.fonts.ready')
            pagina.wait_for_timeout(800)
            destino = SALIDAS[0] / f'valkiria-flowers-catalog-{lang}.pdf'
            pagina.pdf(path=str(destino), format='A4', print_background=True, prefer_css_page_size=True)
            comprimir(destino)
            shutil.copy(destino, SALIDAS[1] / destino.name)
            print(f'Listo: {destino.relative_to(RAIZ)} ({destino.stat().st_size // 1024} KB)')
        navegador.close()
finally:
    servidor.terminate()
