import { validLayoutKeys } from '../../src/common/types.ts';
import { cardDraft, tagDraft, textDraft, imageUrl } from './model.js';

export const widths = { phone: 'Телефон', tablet: 'Планшет', note: 'Ноутбук', desktop: 'Компьютер', wide: 'Широкий экран' };
export const corners = {
    'start start': 'Сверху слева', 'start end': 'Сверху справа',
    'end start': 'Снизу слева', 'end end': 'Снизу справа',
};
const text = value => typeof value === 'string' ? value : '';
const oneOf = (value, options) => options.includes(value) ? value : options[0];

function sources(data) {
    return Object.fromEntries(validLayoutKeys.map(key => {
        const source = data?.[key];
        return [key, { src: text(source?.src), tone: source?.tone === 'dark' ? 'dark' : 'light' }];
    }));
}

export function visualDraft(args, tag) {
    if (typeof args?.photos?.wide?.src !== 'string' || !Array.isArray(args.badges)) return;
    const image = tag === 'coral-image';
    const banner = tag === 'coral-main-banner';
    const content = image ? {} : textDraft(args, false);
    if (!content) return;
    const badges = args.badges.map(item => {
        if (!item?.tag || !item.feature) return;
        const feature = cardDraft(item.feature, false);
        if (feature && typeof item.tag.text === 'string') {
            return { kind: item.kind === 'feature' ? 'feature' : 'tag', tag: tagDraft(item.tag), feature };
        }
    });
    if (badges.includes(undefined)) return;
    return {
        ...content, photos: sources(args.photos), night: sources(args.night),
        alt: text(args.alt), decorative: args.decorative === true, responsive: !image && args.responsive === true,
        separate: banner && args.separate === true, theme: oneOf(args.theme, ['inherit', 'light', 'dark']),
        variant: banner && args.variant === 'nlp' ? 'nlp' : 'default',
        preface: text(args.preface), weight: oneOf(args.weight, ['600', '300', '400', '500', '700', '800']),
        prefaceWidth: text(args.prefaceWidth), lineWidth: text(args.lineWidth), sublineWidth: text(args.sublineWidth),
        badges, location: text(args.location), showPlace: args.showPlace === true,
        place: oneOf(args.place, ['end start', 'end end', 'start start', 'start end']),
        position: oneOf(args.position, Object.keys(corners)),
        trait: args.trait === 'vivid' ? 'vivid' : 'plain', layout: args.layout === 'alt' ? 'alt' : 'normal',
        fraction: oneOf(args.fraction, ['', '1/3', '2/5', '1/2', 'custom']),
        custom: text(args.custom), autoHeight: args.autoHeight === true, wrapSection: args.wrapSection !== false,
    };
}

export function fractionOf(model) {
    const value = model.fraction === 'custom' ? model.custom.trim() : model.fraction;
    if (!value && !model.fraction) return model.trait === 'plain' ? .5 : .382;
    if (!/^\d+\s*\/\s*\d+$/.test(value)) return;
    const [a, b] = value.split('/').map(Number);
    if (a > 0 && a < b && Number.isFinite(b)) return a / b;
}

export function photoSets(model, banner) {
    if (!banner || model.variant === 'nlp') return [['', model.photos]];
    return (model.theme === 'inherit' ? ['light', 'dark'] : [model.theme])
        .map(theme => [theme, theme === 'dark' && model.separate ? model.night : model.photos]);
}

export function activeWidths(model, photos) {
    return validLayoutKeys.filter(key => key === 'wide' ||
        (model.responsive && model.variant !== 'nlp' && photos[key].src.trim()));
}

export function visualError(model, tag) {
    const banner = tag === 'coral-main-banner';
    const standard = model.variant !== 'nlp';
    for (const [theme, photos] of photoSets(model, banner)) {
        for (const key of activeWidths(model, photos)) {
            if (!imageUrl(photos[key].src.trim())) {
                const prefix = model.separate ? (theme === 'dark' ? 'Тёмная тема. ' : 'Светлая тема. ') : '';
                return prefix + (model.responsive && standard ? widths[key] + '. ' : '') + 'Укажите корректный адрес изображения.';
            }
        }
    }
    if (!model.decorative && !model.alt.trim()) return 'Опишите изображение или отметьте его как декоративное.';
    if (standard && model.showPlace && !model.location.trim()) return 'Укажите название места.';
    if (tag === 'coral-pictorial' && !fractionOf(model)) return 'Введите дробь между 0 и 1, например 2/5.';
    if (banner) {
        if (!model.heading.trim()) return 'Введите заголовок баннера.';
        for (const [key, visible] of [['lineWidth', true], ['prefaceWidth', standard && model.preface.trim()], ['sublineWidth', model.body.answer.trim()]]) {
            const value = model[key].trim();
            if (visible && value && !/^\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?){0,4}$/.test(value)) return 'Проверьте ширину текста. Пример — 20 / 30.';
        }
    }
}
