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
        outDir: resolve(__dirname, '../../../dist/lib/coral'),
        // SVG files are exported independently into the icons subdirectory.
        emptyOutDir: false,
        cssCodeSplit: false,
        // minify: false,
        rollupOptions: {
            input: resolve(__dirname, './index.ts'),
            output: {
                format: 'iife',
                entryFileNames: 'corallium.js',
                assetFileNames: asset => asset.names.some(name => name.endsWith('.css'))
                    ? 'corallium.css'
                    : 'assets/[name]-[hash][extname]'
            }
        },
    }
});
