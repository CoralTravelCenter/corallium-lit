import { readFile } from 'node:fs/promises';
import { cleanupSVG, exportToDirectory, importFromFigma, runSVGO, SVG } from "@iconify/tools";

import { validIconIds } from '../src/common/icons.ts';
import dotenv from 'dotenv';
dotenv.config({ path: ['.env.local', '.env'] });

const localIcons = new Map([
    ['ui--sunlight--regular', 'public/icons/sunlight.svg'],
    ['ui--seawaves--regular', 'public/icons/seawaves.svg'],
]);
// Этот импорт ограничен страницами User Interface. Остальные группы поставляются отдельно.
const expected = new Set(validIconIds.filter(id => id.startsWith('ui--')));
const sources = new Map();

const { iconSet } = await importFromFigma({
    file: process.env.FIGMA_CORAL_ICONS_FILE_ID,
    token: process.env.FIGMA_API_TOKEN,
    pages: ['Thin Style', 'Regular Style', 'Solid Style'],
    cacheDir: 'import-cache',
    depth: 3,
    iconNameForNode: (node) => {
        if (node.type !== 'COMPONENT' || node.width !== 24) return null;
        const [group, name] = node.name.split('/');
        if (normalize(group) !== 'userinterface' || !name) return null;

        const style = node.parents[0].name.trim().split(/\s+/)[0].toLowerCase();
        const id = `ui--${normalize(name)}--${style}`;
        if (!expected.has(id) || localIcons.has(id)) return null;
        if (sources.has(id)) {
            throw new Error(`Duplicate icon ${id}: Figma nodes ${sources.get(id)} and ${node.id}`);
        }
        sources.set(id, node.id);
        return id;
    },
});

for (const [id, path] of localIcons) {
    const svg = new SVG(await readFile(path, 'utf8'));
    cleanupSVG(svg);
    if (!iconSet.fromSVG(id, svg)) throw new Error(`Cannot import local icon: ${id}`);
}

const missing = [...expected].filter(id => !iconSet.exists(id));
if (missing.length) throw new Error(`Missing icons (${missing.length}): ${missing.join(', ')}`);

for (const id of expected) {
    const svg = iconSet.toSVG(id);
    if (!svg) throw new Error(`Invalid SVG: ${id}`);
    const original = svg.toString();
    runSVGO(svg);
    if (!svg.getBody().trim()) throw new Error(`Empty SVG after optimization: ${id}`);
    if (svg.toString().length < original.length && !iconSet.fromSVG(id, svg)) {
        throw new Error(`Cannot update icon: ${id}`);
    }
}

const files = await exportToDirectory(iconSet, { target: 'dist/lib/coral/icons' });
if (files.length !== expected.size) throw new Error(`Exported ${files.length} of ${expected.size} icons`);
console.log(`Exported ${files.length} icons`);

function normalize(part) {
    return part.toLowerCase().replace(/\W/g, '');
}
