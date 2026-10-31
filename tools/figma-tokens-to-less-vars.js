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

less_lines.push('// Text styles (paragraphSpacing is Figma metadata, not a CSS margin)');
js_lines.push('// Text styles');
for (const [name, style] of Object.entries(tokens['text-styles'])) {
    const key = name.toLowerCase().replace(/[_ ]/g, '-');
    const cssStyle = {
        fontFamily: `"${ style.fontFamily }", sans-serif`,
        fontSize: `${ resolveDimension(style.fontSize) }px`,
        lineHeight: `${ resolveDimension(style.lineHeight) }px`,
        fontWeight: resolveDimension(style.fontWeight),
        letterSpacing: style.letterSpacing,
    };
    less_lines.push(`.text-style-${ key }() {`);
    for (const [property, value] of Object.entries(cssStyle)) {
        const cssProperty = property.replace(/[A-Z]/g, letter => `-${ letter.toLowerCase() }`);
        const sourceValue = style[property];
        const lessValue = sourceValue?.ref ? `@${ cleanupKey(sourceValue.ref) }` : value;
        less_lines.push(`    ${ cssProperty }: ${ lessValue };`);
    }
    less_lines.push('}');
    js_lines.push(`export const text_style_${ key.replaceAll('-', '_') } = ${ JSON.stringify(cssStyle, null, 4) };`);
}

writeFileSync(less_output_path, less_lines.join("\n") + "\n", { encoding: 'utf8' });
writeFileSync(js_output_path, js_lines.join("\n") + "\n", { encoding: 'utf8' });

//======================================================================
function cleanupKey(k) {
    return k.split('-').slice(1).join('-');
}
function keyToJSVar(k) {
    return k.split('-').slice(1).join('_');
}
function resolveDimension(value) {
    if (typeof value === 'number') return value;
    const dimension = dimensionTokens[value.ref];
    if (!dimension) throw new Error(`Unknown dimension token: ${ value.ref }`);
    return dimension.desktop;
}
