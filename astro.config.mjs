import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://juancho-00.github.io',
  // Un solo archivo HTML por página: más simple de publicar y de previsualizar
  build: { inlineStylesheets: 'always' },
});
