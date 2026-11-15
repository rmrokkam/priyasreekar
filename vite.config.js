import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    // Lets `npm run dev` talk to a locally running `npm run server`
    // (port 3001) without CORS setup — matches production where the
    // Express server serves both the API and the built frontend.
    proxy: {
      '/api': 'http://localhost:3001',
    },
  },
});
