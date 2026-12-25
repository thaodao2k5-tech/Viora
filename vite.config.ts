import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {cpSync} from 'node:fs';
import {defineConfig} from 'vite';

export default defineConfig({
  plugins: [
    react(), tailwindcss(),
    {
      name: 'viora-assets',
      apply: 'build',
      closeBundle() {
        for (const folder of ['viora','recipes']) {
          cpSync('public/assets/' + folder, 'dist/assets/' + folder, {recursive: true});
        }
      },
    },
  ],
  build: {copyPublicDir: false},
  server: {
    fs: {deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/.runtime/**', '**/backups/**', '**/*.sqlite*']},
    watch: {ignored: ['**/.runtime/**','**/backups/**','**/test-results/**']},
  },
});
