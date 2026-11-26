import { defineConfig } from 'vite';

// Port 5180 keeps this project clear of the Divvy project's dev server (5173).
export default defineConfig({
  server: { port: 5180, strictPort: true },
  preview: { port: 5181, strictPort: true },
});
