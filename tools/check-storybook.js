import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { examples } from '../stories/examples.js';
import { contracts } from '../stories/contracts.js';

const root = 'src/coral/lib/components';
const names = readdirSync(root, { recursive: true })
    .filter(file => file.endsWith('.ts'))
    .flatMap(file => Array.from(readFileSync(root + '/' + file, 'utf8')
        .matchAll(/@customElement\(['"](coral-[\w-]+)['"]\)/g), match => match[1])).sort();
const out = 'storybook-static/';
const { entries } = JSON.parse(readFileSync(out + 'index.json', 'utf8'));
assert.deepEqual(Object.keys(examples).sort(), names);
assert.deepEqual(Object.keys(contracts).sort(), names);
for (const name of names) {
    const pages = Object.values(entries).filter(entry => entry.id.endsWith('--' + name));
    assert.equal(pages.length, 1, name);
    assert.equal(pages[0].name, examples[name].title);
    assert.ok(examples[name].html.includes('<' + name), name);
}
for (const file of ['index.html', 'iframe.html']) assert.ok(readFileSync(out + file).length);
for (const file of readdirSync(out, { recursive: true })) {
    assert.doesNotMatch(file, /(^|\/)landing(\/|\.|$)/);
    if (/\.(html|css|js)$/.test(file)) {
        assert.doesNotMatch(readFileSync(out + file, 'utf8'), /\/landing\/|view=landing|landing\.html/, file);
    }
}
console.log('Проверено компонентов:', names.length);
