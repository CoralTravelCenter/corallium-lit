import { test } from 'node:test'
import assert from 'node:assert/strict'
import { fetchCoral, injectPlayground } from './shell.ts'

const container = '<div id="monkey-app"><div>demo</div></div>'
const page = body => '<html><head></head><body>' + body + '</body></html>'

test('keeps Next data and unrelated scripts, replaces only the published library', () => {
    const src = 'https://b2ccdn.coral.ru/content/lib/corallium/corallium-2025-v3.js'
    const next = '<script id="__NEXT_DATA__" type="application/json">' + JSON.stringify({src}) + '</script>'
    const other = '<script src="/_next/main.js"></script>'
    const html = injectPlayground(page(container + next + other + '<script src="' + src + '"></script>'))
    assert.ok(html.includes(container + next + other))
    assert.equal(html.split(src).length, 2)
    assert.equal(html.match(/src="\/src\/coral\/playground.ts"/g)?.length, 1)
    assert.ok(html.includes('/@vite/client'))
})

test('removes legacy component scripts only from the Coral CDN, preserving Next data', () => {
    const base = 'https://b2ccdn.coral.ru/content/user-scripts/'
    const urls = ['aside', 'popup', 'bubble', 'timer'].map(name =>
        base + 'coral-' + name + '-component-12_3_45.js?v=1')
    const script = src => '<script defer src="' + src + '"></script>'
    const keep = '<script id="__NEXT_DATA__" type="application/json">' + JSON.stringify(urls) + '</script>'
        + script(urls[0].replace('b2ccdn.coral.ru', 'example.org'))
        + script(base + 'coral-other-component-1_0_0.js')
        + script(base + 'coral-popup-component-helper.js')
    const html = injectPlayground(page(container + urls.map(script).join('') + keep))
    assert.ok(html.includes(container + keep))
})

test('fails explicitly when the host is missing, incomplete or inside a template', () => {
    for (const body of ['', '<div id="monkey-app">', '<template>'+container+'</template>']) {
        assert.throws(() => injectPlayground(page(body)), /monkey-app/)
    }
})

test('public resources never follow a redirect outside Coral', async () => {
    const calls = []
    const mock = async (url, options) => {
        calls.push(url.href)
        assert.equal(options.headers, undefined)
        assert.equal(options.redirect, 'manual')
        return Response.redirect('https://example.org/')
    }
    await assert.rejects(fetchCoral(new URL('https://www.coral.ru/asset'), 'GET', mock), /origin/)
    assert.deepEqual(calls, ['https://www.coral.ru/asset'])
})
