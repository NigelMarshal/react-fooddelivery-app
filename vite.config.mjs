import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // The same output folder as create-react-app had
  build: { outDir: 'build' },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
    // Node cannot load the spinner package as it is, so Vite transforms it
    server: { deps: { inline: ['react-loader-spinner'] } },
  },
});
