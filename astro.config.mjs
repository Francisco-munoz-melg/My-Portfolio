// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
  vite: {
    ssr: {
      noExternal: ['tech-stack-icons']
    },
    plugins: [tailwindcss()]
  },

  integrations: [react(), icon({
    // Dile a la integración que incluya el set "mdi"
    // '*' significa que cargue todos los iconos de ese set.
    include: {
      mdi: ['*']
    }
  })]

});