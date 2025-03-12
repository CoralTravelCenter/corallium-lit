import { readFileSync, writeFileSync } from 'node:fs'

const [input_path, less_output_path, js_output_path] = process.argv.slice(2);

const tokens_source = readFileSync(input_path);
const tokens = JSON.parse(tokens_source);


const less_lines = [];
const js_lines = [];

less_lines.push('// Colors');
js_lines.push('// Colors');
const colorTokens = tokens['color-tokens'];
const colorTokenKeys = Object.keys(colorTokens).sort();
for (const k of colorTokenKeys) {
    less_lines.push(`@${ cleanupKey(k) }--light: ${ colorTokens[k]['coral-light'] };`);
    less_lines.push(`@${ cleanupKey(k) }--dark: ${ colorTokens[k]['coral-dark'] };`);
    js_lines.push(`export const ${ keyToJSVar(k) }__light = "${ colorTokens[k]['coral-light'] }";`);
    js_lines.push(`export const ${ keyToJSVar(k) }__dark = "${ colorTokens[k]['coral-dark'] }";`);
}

less_lines.push('// Dimensions');
js_lines.push('// Dimensions');
const dimensionTokens = tokens['dimension-tokens'];
const dimensionTokenKeys = Object.keys(dimensionTokens).sort();
for (const k of dimensionTokenKeys) {
    const unit = ~k.indexOf('weight') ? '' : 'px';
    less_lines.push(`@${ cleanupKey(k) }: ${ dimensionTokens[k]['desktop'] }${ unit };`);
    js_lines.push(`export const ${ keyToJSVar(k) } = ${ unit && '"' }${ dimensionTokens[k]['desktop'] }${ unit }${ unit && '"' };`);
}

writeFileSync(less_output_path, less_lines.join("\n"), { encoding: 'utf8' });
writeFileSync(js_output_path, js_lines.join("\n"), { encoding: 'utf8' });

//======================================================================
function cleanupKey(k) {
    return k.split('-').slice(1).join('-');
}
function keyToJSVar(k) {
    return k.split('-').slice(1).join('_');
}
