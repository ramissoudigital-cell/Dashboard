import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      base: './',
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [
        react(),
        VitePWA({
          registerType: 'autoUpdate',
      workbox: {
        maximumFileSizeToCacheInBytes: 5000000
      },
          includeAssets: ['favicon.ico', 'icone.png', 'logo.png', 'apple-touch-icon.svg', 'pwa-192x192.svg', 'pwa-512x512.svg'],
          manifest: {
            name: 'fatoumaba',
            short_name: 'fatoumaba',
            description: 'Application de gestion scolaire et tableau de bord',
            theme_color: '#BFDBFE',
            background_color: '#BFDBFE',
            display: 'fullscreen',
            display_override: ['fullscreen', 'standalone'],
            icons: [
              {
                src: '/icone.png',
                sizes: '192x192',
                type: 'image/png',
                purpose: 'any'
              },
              {
                src: '/icone.png',
                sizes: '512x512',
                type: 'image/png',
                purpose: 'any'
              },
              {
                src: '/icone.png',
                sizes: 'any',
                type: 'image/png',
                purpose: 'maskable'
              }
            ]
          }
        })
      ],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
