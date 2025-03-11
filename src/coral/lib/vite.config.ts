import { resolve } from 'node:path';
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
    plugins: [vue({
        features: {
            optionsAPI: false,
            customElement: true
        }
    })],
    build: {
        minify: false,
        rollupOptions: {
            input: resolve(__dirname, './index.ts'),
            output: {
                format: 'iife',
                dir: 'dist/lib/coral',
                entryFileNames: 'corallium.js'
            }
        },
    }
});
