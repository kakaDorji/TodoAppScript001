import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  server: {
    proxy: {
      '/api': {
        target: 'https://script.google.com',
        changeOrigin: true,
        rewrite: (path) =>
          path.replace(
            /^\/api/,
          '/macros/s/AKfycbyliVEyHNqEJ1x1tpseXeZx9rrNjqDPGF5ItK0HdFUBlioJxS-O6WNuK4wIWGMTHoYtBw/exec'
          ),
      },
    },
  },
});
