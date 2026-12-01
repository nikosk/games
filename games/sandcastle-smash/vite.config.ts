import { defineConfig } from 'vite';

export default defineConfig({
  base: '/games/sandcastle-smash/',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
