import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

const base =
  (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env?.VITE_BASE_PATH || '/';

export default defineConfig({
  base,
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
  },
  test: { environment: 'jsdom', setupFiles: './src/test-setup.ts' },
});
