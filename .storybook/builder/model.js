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

function buttonSize(value) {
    const sizes = text(value).split(/\s*\/\s*/);
    return sizes.length <= validLayoutKeys.length && sizes.every(size => validButtonSizes.includes(size))
        ? sizes.join(' / ') : 'large';
}

export function buttonDraft(args) {
    if (typeof args?.actionLabel !== 'string' || typeof args.disabled !== 'boolean') return;
    return {
        actionLabel: args.actionLabel, action: args.action === 'a' ? 'a' : 'button',
        actionUrl: text(args.actionUrl), newTab: args.newTab === true,
        disabled: args.disabled, wrapSection: args.wrapSection !== false,
        trait: validButtonTraits.includes(args.trait) ? args.trait : 'vivid',
        shape: shape(args.shape),
        size: buttonSize(args.size),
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

export function groupDraft(args) {
    if (!Array.isArray(args?.items)) return;
    const primary = args.items.findIndex(item => item?.primary === true);
    const items = args.items.map((item, index) => {
        const button = buttonDraft(item);
        if (!button) return;
        return {
            ...button, primary: index === primary,
            ownShape: item.ownShape === true, ownSize: item.ownSize === true,
        };
    });
    if (items.includes(undefined)) return;
    return {
        items, shape: shape(args.shape), size: buttonSize(args.size),
        trait: validButtonTraits.includes(args.trait) ? args.trait : 'ghost',
        'primary-trait': validButtonTraits.includes(args['primary-trait']) ? args['primary-trait'] : 'vivid',
        wrapSection: args.wrapSection !== false,
    };
}

export function textDraft(args, timer) {
    const button = buttonDraft(args?.button);
    if (!button || typeof args.body?.answer !== 'string') return;
    const content = {
        heading: text(args.heading), body: normalizeRichText(args.body),
        button, wrapSection: args.wrapSection !== false,
    };
    if (timer) {
        button.action = 'a';
        return {
            ...content, actions: args.actions === 'single' ? 'single' : 'none',
            deadline: text(args.deadline), zone: args.zone === 'local' ? 'local' : 'moscow',
        };
    }
    const group = groupDraft(args.group);
    if (!group) return;
    return { ...content, actions: ['group', 'single'].includes(args.actions) ? args.actions : 'none', group };
}

export function timerValue({ deadline, zone }) {
    if (!/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(deadline)) return '';
    // Сверяем календарную дату без часового пояса компьютера редактора.
    const date = new Date(deadline + 'Z');
    if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 16) !== deadline) return '';
    return deadline + (zone === 'local' ? '' : '+03:00');
}
