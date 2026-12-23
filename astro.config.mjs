import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://inlinea.fr',
  trailingSlash: 'always',
  vite: {
    plugins: [tailwindcss()],
    server: { allowedHosts: true },
  },
});
