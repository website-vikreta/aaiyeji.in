import { defineConfig } from 'vite';

// Standalone build, served by the aaiyeji Next app at /to-rutika-abhishek-wedding
export default defineConfig({
  base: '/to-rutika-abhishek-wedding/',
  build: {
    // Lowers modern CSS/JS (e.g. `inset`) so older iOS/Android browsers render it.
    target: ['es2018', 'safari13', 'chrome80'],
    cssTarget: ['safari13', 'chrome80'],
    outDir: '../../public/to-rutika-abhishek-wedding',
    emptyOutDir: true,
  },
});
