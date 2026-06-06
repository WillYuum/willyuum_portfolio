import { defineConfig } from 'vite';
import solid from 'vite-plugin-solid';

const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1];
const pagesBase = process.env.GITHUB_ACTIONS && repositoryName ? `/${repositoryName}/` : '/';

export default defineConfig({
  base: pagesBase,
  plugins: [solid()],
  server: {
    port: 5173,
  },
});
