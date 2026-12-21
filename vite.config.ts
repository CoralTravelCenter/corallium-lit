import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import { coralPreview } from './tools/dev/shell'

export const resolve = {
    alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
        '@lib': fileURLToPath(new URL('./src/coral/lib', import.meta.url)),
        '@components': fileURLToPath(new URL('./src/coral/lib/components', import.meta.url)),
        '@styles': fileURLToPath(new URL('./src/coral/styling', import.meta.url))
    }
}

export default defineConfig(({ command, isPreview, mode }) => {
    // Lower Lit auto-accessors before Rollup parses the modules.
    const esbuild = { target: 'es2022' }
    if (command === 'build' && mode === 'library') {
        return {
            esbuild,
            resolve,
            publicDir: false,
            build: {
                outDir: 'dist/lib/coral',
                emptyOutDir: false, // Keep independently exported icons.
                lib: {
                    entry: 'src/coral/lib/index.ts',
                    formats: ['iife'],
                    name: 'Corallium',
                    fileName: () => 'corallium.js',
                    cssFileName: 'corallium'
                }
            }
        }
    }

    const live = command === 'serve' && !isPreview
    return {
        esbuild,
        resolve,
        appType: live ? 'custom' : 'spa',
        plugins: [live && coralPreview()],
        server: {
            host: '127.0.0.1',
            port: 5173,
            open: '/monkey/',
            proxy: live ? {
                '/endpoints/': {
                    target: 'https://www.coral.ru',
                    changeOrigin: true,
                    configure(proxy) {
                        proxy.on('proxyReq', request => {
                            for (const key of ['cookie', 'authorization', 'proxy-authorization']) {
                                request.removeHeader(key)
                            }
                        })
                        proxy.on('proxyRes', response => {
                            delete response.headers['set-cookie']
                        })
                    }
                }
            } : undefined
        }
    }
})
