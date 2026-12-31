// Vite build settings.
// base './' makes every asset path relative, so the site works on GitHub Pages
// whether it lives at username.github.io or username.github.io/repo-name/.
// You normally never need to touch this file.
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    cssCodeSplit: false, // keep all CSS in one file so it is always included
    // Build a classic (non-module) script. Browsers block module scripts on
    // double-clicked files (file://), so this lets you open dist/index.html
    // directly after `npm run build`, as well as on GitHub Pages.
    rollupOptions: { output: { format: 'iife', inlineDynamicImports: true } },
  },
  plugins: [
    {
      name: 'file-friendly-html',
      apply: 'build',
      transformIndexHtml: {
        order: 'post',
        // turns <script type="module" crossorigin ...> into a plain deferred script
        handler: (html) =>
          html
            .replace(/<script type="module" crossorigin/g, '<script defer')
            .replace(/ crossorigin(?=[ >])/g, ''),
      },
    },
  ],
});
