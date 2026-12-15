import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// En GitHub Pages el sitio vive en sergiomartellotti.github.io/AmaliaDelGiudice/, así que la versión
// publicada (npm run build y npm run preview) usa esa carpeta como base. Con npm run dev sigue en la raíz.
// Si más adelante tiene dominio propio (por ejemplo amaliadelgiudice.com.ar), cambiar a base: '/'.
export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? '/AmaliaDelGiudice/' : '/',
  plugins: [react()],
}));
