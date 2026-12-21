import type { Plugin } from 'vite';

/**
 * Inlines the entry script and stylesheet into index.html at build time.
 * Sandboxed preview frames can have an opaque origin, where module scripts and
 * crossorigin stylesheets fetched by URL fail CORS. Inline code needs no fetch.
 * Images stay as files next to index.html and load by relative path.
 */
export const inlineEntry = (): Plugin => ({
  name: 'storybook:inline-entry',
  apply: 'build',
  enforce: 'post',
  generateBundle(_options, bundle) {
    const html = bundle['index.html'];
    if (html?.type !== 'asset' || typeof html.source !== 'string') return;
    let source = html.source;
    for (const [fileName, chunk] of Object.entries(bundle)) {
      if (chunk.type === 'chunk' && chunk.isEntry) {
        const tag = new RegExp(`<script type="module" crossorigin src="[^"]*${fileName}"></script>`);
        if (!tag.test(source)) continue;
        source = source.replace(tag, () => `<script type="module">${chunk.code.replace(/<\/script/g, '<\\/script')}</script>`);
        Reflect.deleteProperty(bundle, fileName);
      }
      if (chunk.type === 'asset' && fileName.endsWith('.css') && typeof chunk.source === 'string') {
        const css = chunk.source;
        const tag = new RegExp(`<link rel="stylesheet" crossorigin href="[^"]*${fileName}">`);
        if (!tag.test(source)) continue;
        source = source.replace(tag, () => `<style>${css}</style>`);
        Reflect.deleteProperty(bundle, fileName);
      }
    }
    html.source = source;
  },
});
