import { defineConfig } from 'vite';

// Electron production uses file:// URLs; relative asset paths are required.
export default defineConfig({
  base: './',
});
