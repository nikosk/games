import { defineConfig } from 'vite';

export default defineConfig({
  base: '/games/beach-ball-bash/',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
