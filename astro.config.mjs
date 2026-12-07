import { defineConfig } from 'astro/config';

// Served by the showcase under https://yurdakul.net.tr/kavela/ (see README).
export default defineConfig({
  site: 'https://yurdakul.net.tr',
  base: process.env.PREVIEW_BASE_PATH || '/kavela',
  trailingSlash: 'always',
  outDir: './out',
  build: { format: 'directory', assets: '_astro' },
  devToolbar: { enabled: false },
  image: { responsiveStyles: false },
});
