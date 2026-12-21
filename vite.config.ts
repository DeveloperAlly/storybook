/// <reference types="vitest/config" />
import { fileURLToPath, URL } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { inlineEntry } from './build-tools/inlineEntry';

// base './' keeps every asset path relative, so dist/ works from any sub-path
// (including a sandboxed artifact frame). Routing is hash-based (see src/app/App.tsx).
export default defineConfig({
  base: './',
  plugins: [react(), inlineEntry()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
  },
  experimental: {
    // Entry JS is inlined into index.html (see build-tools/inlineEntry.ts), so asset URLs in JS
    // resolve against the document instead of the chunk's own location.
    renderBuiltUrl: (filename, { hostType }) =>
      hostType === 'js' ? { runtime: `new URL(${JSON.stringify(filename)}, document.baseURI).href` } : { relative: true },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
    css: { modules: { classNameStrategy: 'non-scoped' } },
  },
});
