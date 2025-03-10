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
        outDir: '../../../dist/lib/coral',
        rollupOptions: {
            external: ['vue']
        },
        lib: {
            name: 'corallium',
            entry: './index.ts',
            formats: ['iife', 'es']
        }
    }
});
