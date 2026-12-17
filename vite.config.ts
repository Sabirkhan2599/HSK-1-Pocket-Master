import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';
import {VitePWA} from 'vite-plugin-pwa';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Makes the app installable ("Add to Home Screen") and usable offline.
      // New versions are picked up automatically the next time the app opens.
      VitePWA({
        registerType: 'autoUpdate',
        // We register from src/utils/updates.ts so the app can check for new versions often.
        injectRegister: false,
        includeAssets: ['icon.svg', 'apple-touch-icon.png'],
        manifest: {
          name: 'HSK Pocket',
          short_name: 'HSK Pocket',
          description: 'Learn the HSK 3.0 words for levels 1 to 4, a few minutes a day.',
          start_url: '/#/today',
          scope: '/',
          display: 'standalone',
          background_color: '#f7f5f1',
          theme_color: '#f7f5f1',
          icons: [
            {src: 'icon-192.png', sizes: '192x192', type: 'image/png'},
            {src: 'icon-512.png', sizes: '512x512', type: 'image/png'},
            {src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable'},
          ],
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
          // The word lists make the main file large; allow it to be cached.
          maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
          // Recorded audio (public/audio) is not downloaded up front, it is
          // thousands of files. Each clip is saved the first time it plays,
          // so it then works offline too.
          runtimeCaching: [
            // Stroke-order shapes for Writing practice: one file per HSK level,
            // saved the first time it is used, then served from the phone.
            {
              urlPattern: ({url}) => url.pathname.startsWith('/strokes/') && url.pathname.endsWith('.json'),
              handler: 'StaleWhileRevalidate',
              options: {
                cacheName: 'stroke-data',
                expiration: {maxEntries: 8},
                cacheableResponse: {statuses: [0, 200]},
              },
            },
            {
              urlPattern: ({url}) => url.pathname === '/audio/manifest.json',
              handler: 'StaleWhileRevalidate',
              options: {cacheName: 'audio-manifest'},
            },
            {
              urlPattern: ({url}) => url.pathname.startsWith('/audio/') && url.pathname.endsWith('.mp3'),
              handler: 'CacheFirst',
              options: {
                cacheName: 'audio-clips',
                expiration: {maxEntries: 6000},
                cacheableResponse: {statuses: [0, 200]},
                rangeRequests: true,
              },
            },
          ],
          // A new version takes over at once instead of waiting for every tab to close.
          skipWaiting: true,
          clientsClaim: true,
          cleanupOutdatedCaches: true,
        },
      }),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
