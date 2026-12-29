import { validButtonShapes, validButtonSizes, validButtonTraits, validIconIds, validLayoutKeys } from '../../src/common/types.ts';
import { normalizeRichText, validHref } from '../accordion.js';

const icons = new Set(validIconIds);
const name = value => icons.has(value) ? value : '';
const text = value => typeof value === 'string' ? value : '';
const shape = value => validButtonShapes.includes(value) ? value : 'pill';

export function imageUrl(value) {
    return validHref(value) && /^(https?:\/\/|\/|\.{1,2}\/)/i.test(value);
}

export const validColor = value => /^(#[\da-f]{3}|#[\da-f]{6}|transparent|currentColor)$/i.test(value);
export const validSize = value => /^\d+(\.\d+)?$/.test(value) && Number.isFinite(+value) && +value > 0;

export function iconDraft(args) {
    if (typeof args?.icon !== 'string') return;
    return {
        icon: name(args.icon), source: args.source === 'url' ? 'url' : 'catalog',
        src: text(args.src), shape: shape(args.shape),
        box: text(args.box), symbolSize: text(args.symbolSize),
        'back-color': text(args['back-color']), 'fore-color': text(args['fore-color']),
        wrapSection: args.wrapSection !== false,
    };
}

export function iconAttributes(args) {
    const url = args.source === 'url';
    const result = {
        icon: url ? '' : args.icon, src: url && imageUrl(args.src) ? args.src : '',
        shape: args.shape,
        'icon-size': validSize(args.box) ? args.box + 'px' : '',
        'symbol-size': validSize(args.symbolSize) ? args.symbolSize + 'px' : '',
    };
    for (const key of ['back-color', 'fore-color']) result[key] = validColor(args[key]) ? args[key] : '';
    return result;
}

export function buttonDraft(args) {
    if (typeof args.actionLabel !== 'string' || typeof args.disabled !== 'boolean') return;
    const sizes = text(args.size).split(/\s*\/\s*/);
    return {
        actionLabel: args.actionLabel, action: args.action === 'a' ? 'a' : 'button',
        actionUrl: text(args.actionUrl), newTab: args.newTab === true,
        disabled: args.disabled, wrapSection: args.wrapSection !== false,
        trait: validButtonTraits.includes(args.trait) ? args.trait : 'vivid',
        shape: shape(args.shape),
        size: sizes.length <= validLayoutKeys.length && sizes.every(size => validButtonSizes.includes(size))
            ? sizes.join(' / ') : 'large',
        'icon-prefix': name(args['icon-prefix']), 'icon-suffix': name(args['icon-suffix']),
    };
}

export function tagDraft(args) {
    if (typeof args.text !== 'string') return;
    return { text: args.text, icon: name(args.icon), wrapSection: args.wrapSection !== false };
}

export function cardDraft(args, benefit) {
    const graphic = iconDraft(args.graphic);
    if (!graphic || typeof args.body?.answer !== 'string') return;
    const variants = benefit ? ['light', 'accent', 'white'] : ['default', 'plain'];
    const body = normalizeRichText(args.body);
    return {
        ...(benefit && { heading: text(args.heading), layout: args.layout === 'header' ? 'header' : 'default' }),
        body, graphic, showIcon: args.showIcon !== false, wrapSection: args.wrapSection !== false,
        variant: variants.includes(args.variant) ? args.variant : variants[0],
    };
}
