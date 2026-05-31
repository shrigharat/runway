import { defineConfig } from 'vite';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [sveltekit(), tailwindcss()],
  server: {
    proxy: {
      '/api': {
        target: 'https://plane.grexa.ai',
        changeOrigin: true,
        headers: {
          'X-API-Key': 'plane_api_af9be0d9e1f047f4958e8819be745f7b',
        },
      },
    },
  },
});
