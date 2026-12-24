import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { PAGINAS, SITIO } from './src/paginas.js';

// para poner textos dentro de atributos y etiquetas del HTML
const escapar = (texto) => texto.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// La copia de index.html para una página: con su título, su descripción y su dirección, que es lo que leen los
// buscadores y las vistas previas al compartir (WhatsApp, redes), antes de que cargue el sitio.
function paraPagina(html, { titulo, descripcion, url, buscable = true }) {
  const t = escapar(titulo);
  const d = escapar(descripcion);
  let salida = html
    .replace(/<title>[^<]*<\/title>/, `<title>${t}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${d}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${t}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${d}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
    // la foto de la portada se pide antes solo en el inicio, que es donde está
    .replace(/\s*<link rel="preload"[^>]*as="image"[^>]*>/, '');
  if (!buscable) {
    salida = salida
      .replace(/\s*<link rel="canonical"[^>]*>/, '')
      .replace('</title>', '</title>\n    <meta name="robots" content="noindex" />');
  }
  return salida;
}

// GitHub Pages solo sirve archivos que existen: al publicar se copia index.html en una carpeta por página
// (dist/discos/index.html, etc.), así /discos abre bien aunque se entre directo o se recargue.
// 404.html es la misma página: muestra «Esta página no existe» para cualquier otra dirección.
// También arma el mapa del sitio para los buscadores (sitemap.xml).
function paginasParaPages() {
  let salida;
  return {
    name: 'paginas-para-pages',
    apply: 'build',
    configResolved(config) {
      salida = config.build.outDir;
    },
    closeBundle() {
      const inicio = readFileSync(join(salida, 'index.html'), 'utf8');
      for (const [ruta, pagina] of Object.entries(PAGINAS)) {
        mkdirSync(join(salida, ruta), { recursive: true });
        const html = paraPagina(inicio, {
          titulo: `${pagina.titulo} | Amalia Del Giudice`,
          descripcion: pagina.descripcion,
          url: `${SITIO.url}${ruta}/`,
        });
        writeFileSync(join(salida, ruta, 'index.html'), html);
      }
      const noEncontrada = paraPagina(inicio, {
        titulo: 'Página no encontrada | Amalia Del Giudice',
        descripcion: SITIO.descripcion,
        url: SITIO.url,
        buscable: false,
      });
      writeFileSync(join(salida, '404.html'), noEncontrada);

      const direcciones = [SITIO.url, ...Object.keys(PAGINAS).map((ruta) => `${SITIO.url}${ruta}/`)];
      const mapa = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${direcciones.map((d) => `  <url><loc>${d}</loc></url>`).join('\n')}
</urlset>
`;
      writeFileSync(join(salida, 'sitemap.xml'), mapa);
    },
  };
}

// En GitHub Pages el sitio vive en sergiomartellotti.github.io/AmaliaDelGiudice/, así que la versión
// publicada (npm run build y npm run preview) usa esa carpeta como base. Con npm run dev sigue en la raíz.
// Si más adelante tiene dominio propio (por ejemplo amaliadelgiudice.com.ar), cambiar a base: '/' y
// la dirección de SITIO en src/paginas.js y en index.html.
export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? '/AmaliaDelGiudice/' : '/',
  plugins: [react(), paginasParaPages()],
}));
