import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { PAGINAS } from './src/paginas.js';

// GitHub Pages solo sirve archivos que existen: al publicar se copia index.html en una carpeta por página
// (dist/discos/index.html, etc.), así /discos abre bien aunque se entre directo o se recargue.
// 404.html es la misma página: muestra «Esta página no existe» para cualquier otra dirección.
function paginasParaPages() {
  let salida;
  return {
    name: 'paginas-para-pages',
    apply: 'build',
    configResolved(config) {
      salida = config.build.outDir;
    },
    closeBundle() {
      const inicio = join(salida, 'index.html');
      for (const pagina of Object.keys(PAGINAS)) {
        mkdirSync(join(salida, pagina), { recursive: true });
        copyFileSync(inicio, join(salida, pagina, 'index.html'));
      }
      copyFileSync(inicio, join(salida, '404.html'));
    },
  };
}

// En GitHub Pages el sitio vive en sergiomartellotti.github.io/AmaliaDelGiudice/, así que la versión
// publicada (npm run build y npm run preview) usa esa carpeta como base. Con npm run dev sigue en la raíz.
// Si más adelante tiene dominio propio (por ejemplo amaliadelgiudice.com.ar), cambiar a base: '/'.
export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? '/AmaliaDelGiudice/' : '/',
  plugins: [react(), paginasParaPages()],
}));
