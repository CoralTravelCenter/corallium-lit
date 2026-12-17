import { Parser } from 'htmlparser2'
import type { Plugin } from 'vite'
import { readFileSync } from 'node:fs'

const origin = 'https://www.coral.ru'
const path = '/monkey/'
const publishedLibrary = /^\/content\/lib\/corallium\/corallium[^/]*\.js$/
const legacyComponent = /^\/content\/user-scripts\/coral-(?:aside|popup|bubble|timer)-component-\d+(?:[._]\d+)*\.js$/
const routing = readFileSync(new URL('./endpoints.js', import.meta.url), 'utf8')

// Adapted from b2c-landing-vite/src/vite/shell.mjs. Splice at parser offsets
// so Next's serialized data and all unrelated markup retain their original bytes.
export function injectPlayground(source: string) {
    const edits: [number, number, string][] = []
    let depth = 0
    let template = 0
    let start = -1
    let end = -1
    let body = -1
    let remoteScript = -1
    const parser = new Parser({
        onopentag(name, attrs) {
            if (name === 'template') template++
            if (template) return
            if (name === 'head') {
                const offset = parser.endIndex + 1
                edits.push([offset, offset, '<script>' + routing + '</script>'])
            }
            if (name === 'script' && attrs.src) {
                const src = new URL(attrs.src, origin)
                if (src.origin === 'https://b2ccdn.coral.ru' &&
                    (publishedLibrary.test(src.pathname) || legacyComponent.test(src.pathname))) {
                    remoteScript = parser.startIndex
                }
            }
            if (name !== 'div') return
            if (depth) depth++
            else if (start < 0 && attrs.id === 'monkey-app') {
                start = parser.endIndex + 1
                depth = 1
            }
        },
        onclosetag(name, implied) {
            if (name === 'template') template--
            if (template) return
            if (name === 'script' && remoteScript >= 0) {
                edits.push([remoteScript, parser.endIndex + 1, ''])
                remoteScript = -1
            }
            if (name === 'div' && depth && --depth === 0 && !implied) end = parser.startIndex
            if (name === 'body' && !implied) body = parser.startIndex
        }
    })
    parser.end(source)
    if (start < 0 || end < start) throw Error('Coral page has no complete div#monkey-app')
    if (body < end) throw Error('Coral page has no closing body')
    edits.push([body, body,
        '<script type="module" src="/@vite/client"></script><script type="module" src="/src/coral/playground.ts"></script>'])
    for (const [from, to, html] of edits.sort((a,b) => b[0] - a[0])) {
        source = source.slice(0, from) + html + source.slice(to)
    }
    return source
}

export async function fetchCoral(url: URL, method: string, fetcher = fetch) {
    for (let count = 0; count < 6; count++) {
        if (url.origin !== origin || url.username || url.password) throw Error('Unexpected Coral origin')
        const response = await fetcher(url, { method, redirect: 'manual', signal: AbortSignal.timeout(30000) })
        const location = response.headers.get('location')
        if (!location || ![301,302,303,307,308].includes(response.status)) return response
        await response.body?.cancel()
        url = new URL(location, url)
    }
    throw Error('Too many Coral redirects')
}

export function coralPreview(): Plugin {
    return {
        name: 'corallium-live-preview',
        configureServer(server) {
            server.middlewares.use((req, res, next) => {
                if (req.url === '/' || req.url === '/monkey' || req.url === '/index.html') {
                    res.writeHead(302, { Location: path }).end()
                } else next()
            })
            // Vite resolves local modules, public assets and HMR before this fallback.
            return () => server.middlewares.use(async (req, res, next) => {
                if (!req.url || (req.method !== 'GET' && req.method !== 'HEAD')) return next()
                try {
                    const url = new URL(req.url, origin)
                    if (/^\/(?:@|src\/|tools\/|node_modules\/|__vite)/.test(url.pathname)) return next()
                    const page = url.pathname === path
                    const response = await fetchCoral(url, req.method)
                    const type = response.headers.get('content-type') ?? ''
                    if (page && (!response.ok || !type.includes('text/html'))) {
                        throw Error('Expected Coral HTML, received HTTP ' + response.status)
                    }
                    const body = req.method === 'HEAD' ? undefined : page
                        ? injectPlayground(await response.text()) : Buffer.from(await response.arrayBuffer())
                    res.statusCode = response.status
                    res.setHeader('Cache-Control', 'no-store')
                    if (type) res.setHeader('Content-Type', type)
                    res.end(body)
                } catch (error) {
                    const message = error instanceof Error ? error.message : String(error)
                    server.config.logger.error('[coral] ' + message)
                    res.writeHead(502, {'Content-Type':'text/plain; charset=utf-8'}).end('Coral preview unavailable: ' + message)
                }
            })
        }
    }
}
