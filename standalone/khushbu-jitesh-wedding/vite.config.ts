import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // served by the aaiyeji Next app at /to-khushbu-jitesh-wedding (rewrites in next.config.ts)
  base: '/to-khushbu-jitesh-wedding/',
  build: { outDir: '../../public/to-khushbu-jitesh-wedding', emptyOutDir: true },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  test: {
    coverage: {
      provider: 'v8',
      reporter: ['text', 'lcov'],
      reportsDirectory: 'coverage',
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/**/*.test.{ts,tsx}', 'src/vite-env.d.ts'],
    },
  },
});
