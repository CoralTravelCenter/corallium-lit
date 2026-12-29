import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { examples } from '../stories/examples.js';
import { contracts } from '../stories/contracts.js';

const root = 'src/coral/lib/components';
const sources = new Map();
for (const file of readdirSync(root, { recursive: true }).filter(file => file.endsWith('.ts'))) {
    const path = root + '/' + file.replaceAll('\\', '/');
    const source = readFileSync(path, 'utf8');
    for (const [, tag] of source.matchAll(/@customElement\(['"](coral-[\w-]+)['"]\)/g)) {
        assert.ok(!sources.has(tag), tag);
        sources.set(tag, { path, source });
    }
}
const names = [...sources.keys()].sort();
const out = 'storybook-static/';
const { entries } = JSON.parse(readFileSync(out + 'index.json', 'utf8'));
assert.ok(!entries['coral-tab--example'].tags.includes('dev'));
assert.ok(!entries['coral-tab--docs']);
assert.ok(entries['coral-tabs--docs']);
for (const entry of Object.values(entries)) {
    if (entry.type === 'docs') assert.match(entry.id, /^coral-[a-z-]+--docs$/);
}
assert.deepEqual(Object.keys(examples).sort(), names);
assert.deepEqual(Object.keys(contracts).sort(), names);
for (const name of names) {
    const page = entries[name + '--example'];
    const example = examples[name];
    assert.equal(page?.name, example.title, name);
    assert.equal(page.title, example.group + '/' + example.title, name);
    const { path, source } = sources.get(name);
    const file = out + 'services/core/docgen/' + name + '.json';
    const docs = JSON.parse(readFileSync(file, 'utf8')).components[name];
    assert.equal(docs?.customElementsManifest?.manifestPath, path, name);
    assert.equal(docs.customElementsManifest.declaration.tagName, name);
    assert.equal(docs.path, page.importPath);
    const properties = [...source.matchAll(/@property\([^)]*\)\s+(?:accessor|get) (\w+)/g)]
        .map(match => match[1]);
    if (/extends (?:ThemedElement|ResponsiveElement)\b/.test(source)) properties.push('theme');
    for (const key of properties) {
        const info = docs.argTypes[key];
        assert.ok(info?.table.type?.summary && info.description, name + '.' + key);
    }
    for (const [key, spec] of Object.entries(example.controls)) {
        const info = docs.argTypes[key];
        const field = name + '.' + key;
        assert.equal(info?.table.category, 'attributes', field);
        assert.equal(typeof spec === 'boolean', info.type.name === 'boolean', field);
        if (info.type.name === 'enum') {
            assert.ok(Array.isArray(spec) && spec.length, field);
            for (const option of spec) assert.ok(info.type.value.includes(option), field + ' = ' + option);
        }
    }
    assert.ok(example.html.includes('<' + name), name);
}
for (const file of ['index.html', 'iframe.html']) assert.ok(readFileSync(out + file).length);
for (const file of readdirSync(out, { recursive: true })) {
    assert.doesNotMatch(file, /(^|\/)landing(\/|\.|$)/);
    if (/\.(html|css|js)$/.test(file)) {
        assert.doesNotMatch(readFileSync(out + file, 'utf8'), /\/landing\/|view=landing|landing\.html/, file);
    }
}
console.log('Проверено компонентов:', names.length);
