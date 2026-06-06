var _a;
import { defineConfig } from 'vite';
import solid from 'vite-plugin-solid';
var repositoryName = (_a = process.env.GITHUB_REPOSITORY) === null || _a === void 0 ? void 0 : _a.split('/')[1];
var pagesBase = process.env.GITHUB_ACTIONS && repositoryName ? "/".concat(repositoryName, "/") : '/';
export default defineConfig({
    base: pagesBase,
    plugins: [solid()],
    server: {
        port: 5173,
    },
});
