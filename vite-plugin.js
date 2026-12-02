// Lets an application's Vite build import the editor straight from this package:
//
//     // vite.config.js
//     import kodex from './vendor/sp4cecat/kodex-laravel-editor/vite-plugin.js'
//     export default defineConfig({ plugins: [laravel({ ... }), vue(), kodex()] })
//
//     // in a page
//     import { KodexEditor } from '@kodex/vue'      // or '@kodex/react'
//     import '@kodex/style.css'
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = resolve(dirname(fileURLToPath(import.meta.url)), 'dist');

export default function kodex() {
  return {
    name: 'kodex-editor',
    config() {
      return {
        resolve: {
          alias: [
            { find: /^@kodex\/vue$/, replacement: resolve(dist, 'vue.js') },
            { find: /^@kodex\/react$/, replacement: resolve(dist, 'react.js') },
            { find: /^@kodex\/core$/, replacement: resolve(dist, 'kodex.js') },
            { find: /^@kodex\/style\.css$/, replacement: resolve(dist, 'kodex.css') },
            { find: /^@kodex\/content\.css$/, replacement: resolve(dist, 'content.css') },
          ],
          // The package is usually a symlink (composer path repository): without this the app could end up
          // with two copies of its own framework.
          dedupe: ['vue', 'react', 'react-dom'],
        },
      };
    },
  };
}
