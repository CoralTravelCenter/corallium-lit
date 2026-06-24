import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import monkey from 'vite-plugin-monkey';

const packageJson = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'));

export default defineConfig({
    plugins: [
        vue({
            features: {
                optionsAPI: false,
                customElement: true,
            },
        }),
        monkey({
            entry: 'playground/coral-playground.user.ts',
            userscript: {
                name: 'Corallium Playground',
                namespace: 'coraltravelcenter/corallium',
                version: packageJson.version,
                description: 'Inject and test Corallium components on coral.ru/monkey with live updates.',
                match: [
                    'https://www.coral.ru/monkey',
                    'https://www.coral.ru/monkey/*',
                    'https://coral.ru/monkey',
                    'https://coral.ru/monkey/*',
                ],
            },
            server: {
                open: false,
                prefix: 'playground:',
            },
            build: {
                fileName: 'corallium-playground.user.js',
            },
        }),
    ],
});
