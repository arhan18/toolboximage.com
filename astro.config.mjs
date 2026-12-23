// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://toolboximage.com',
  trailingSlash: 'ignore',
  compressHTML: true,
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  build: {
    assets: '_assets',
    inlineStylesheets: 'auto',
  },
  vite: {
    plugins: [
      tailwindcss(),
      {
        name: 'external-wasm',
        enforce: 'pre',
        resolveId(id) {
          if (id.endsWith('.wasm')) {
            return { id, external: true };
          }
          return null;
        },
      },
      {
        name: 'remove-wasm',
        enforce: 'post',
        generateBundle(_, bundle) {
          for (const key of Object.keys(bundle)) {
            if (key.endsWith('.wasm')) {
              delete bundle[key];
            }
          }
        },
      },
    ],
    build: {
      cssMinify: 'lightningcss',
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules')) {
              // Keep vendor chunks lean — no heavy framework deps.
              return 'vendor';
            }
          },
        },
      },
    },
  },
  integrations: [
    sitemap({
      // These pages are noindex, so they do not belong in the sitemap.
      filter: (page) => !/\/(analytics|support)\/?$/.test(page),
      changefreq: 'weekly',
      priority: 0.7,

      serialize(item) {
        // Higher priority for the homepage and core tool pages.
        if (item.url === 'https://toolboximage.com/') {
          item.priority = 1.0;
          item.changefreq = 'weekly';
        }
        if (item.url.includes('compress')) {
          item.priority = 0.9;
          item.changefreq = 'weekly';
        }
        if (item.url.includes('/blog/')) {
          item.priority = 0.6;
          item.changefreq = 'monthly';
        }
        if (item.url.includes('/legal/')) {
          item.priority = 0.3;
          item.changefreq = 'yearly';
        }
        return item;
      },
    }),
  ],
});
