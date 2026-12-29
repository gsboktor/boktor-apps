import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { defineConfig } from 'vite';
import { viteStaticCopy } from 'vite-plugin-static-copy';
import { reactAppConfig } from '../../tools/vite/react-app-config.mjs';

const pdfjsFolder = dirname(createRequire(import.meta.url).resolve('pdfjs-dist/package.json'));

const pdfjsFiles = viteStaticCopy({
  targets: [
    { src: join(pdfjsFolder, 'build/pdf.worker.min.mjs'), dest: '.', rename: { stripBase: true, name: 'pdf.worker.mjs' } },
    { src: join(pdfjsFolder, 'cmaps/*'), dest: 'cmaps', rename: { stripBase: true } },
  ],
});

export default defineConfig(reactAppConfig({ name: 'boktor-portfolio', port: 4200, plugins: [pdfjsFiles] }));
