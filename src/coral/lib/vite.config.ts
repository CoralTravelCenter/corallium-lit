import { resolve } from 'node:path';
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
// import vueJsx from "@vitejs/plugin-vue-jsx";

export default defineConfig({
    plugins: [
        // vueJsx(),
        vue({
            features: {
                optionsAPI: false,
                customElement: true
            },
            template: {
                compilerOptions: {
                    isCustomElement: tag => tag.startsWith("coral-")
                }
            }
        })],
    build: {
        cssCodeSplit: false,
        // minify: false,
        rollupOptions: {
            input: resolve(__dirname, './index.ts'),
            output: {
                format: 'iife',
                dir: 'dist/lib/coral',
                entryFileNames: 'corallium.js',
                assetFileNames: asset => asset.names.some(name => name.endsWith('.css'))
                    ? 'corallium.css'
                    : 'assets/[name]-[hash][extname]'
            }
        },
    }
});
