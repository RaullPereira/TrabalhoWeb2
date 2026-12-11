import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Cadastro de Filmes e Séries',
        short_name: 'Filmes e Séries',
        description: 'Cadastre filmes e séries e marque os que você já assistiu.',
        theme_color: '#175aa4',
        background_color: '#f2f2f2',
        display: 'standalone',
        lang: 'pt-BR',
        icons: [{ src: 'icone.svg', sizes: 'any', type: 'image/svg+xml' }],
      },
    }),
  ],
});
