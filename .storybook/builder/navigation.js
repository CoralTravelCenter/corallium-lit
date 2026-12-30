import { validationMessage, actionError, visualMessage } from './validation.js';

export const blockNames = {
    intro: 'Вступление', button: 'Кнопка', 'button-group': 'Группа кнопок',
    accordion: 'Аккордеон', icon: 'Иконка', tag: 'Метка', feature: 'Характеристика',
    benefit: 'Преимущество', timer: 'Таймер', image: 'Изображение', pictorial: 'Карточка',
    'main-banner': 'Главный баннер', 'contact-generic': 'Контакты',
};

export function blockDefaults(kind) {
    const button = { actionLabel: 'Выбрать тур', disabled: false };
    const graphic = { icon: 'ui--seawaves--regular' };
    const content = {
        heading: 'Отдых у моря', body: { answer: 'До пляжа пять минут пешком.' },
        button, group: { items: [button] },
    };
    switch (kind) {
        case 'button': return button;
        case 'button-group': return content.group;
        case 'icon': return graphic;
        case 'tag': return { text: 'Первая береговая линия' };
        case 'feature':
        case 'benefit': return { ...content, graphic };
        case 'accordion': return {
            mode: 'multi', theme: 'inherit', name: '', icon: '',
            items: [{ question: 'Что входит в тур?', answer: 'Перелёт и проживание.' }],
        };
        case 'timer': return { ...content, deadline: '2030-12-31T23:59' };
        case 'image':
        case 'main-banner':
        case 'pictorial': return {
            ...content, badges: [], alt: 'Курорт Mantera на берегу моря',
            photos: { wide: { src: 'https://b2ccdn.coral.ru/content/img/russia/mantera%20Resort%20Congress.png' } },
        };
        case 'intro': return content;
        case 'contact-generic': return {};
    }
}

export function blockError({ kind, args }) {
    const tag = 'coral-' + kind;
    if (['button-group', 'intro', 'timer'].includes(kind)) return actionError(args);
    if (['image', 'main-banner', 'pictorial'].includes(kind)) return visualMessage(args, tag);
    if (kind === 'accordion') {
        if (!args.items.length) return 'Добавьте вопрос.';
        const i = args.items.findIndex(row => !row.question.trim() || !row.answer.trim());
        if (i >= 0) return 'Заполните вопрос и ответ №' + (i + 1) + '.';
    }
    if (['feature', 'benefit'].includes(kind) && !args.body.answer.trim()) return 'Заполните описание.';
    return validationMessage(tag, args);
}

const transliteration = 'a b v g d e yo zh z i y k l m n o p r s t u f h ts ch sh shch  y  e yu ya'.split(' ');
const letters = Object.fromEntries([...'абвгдеёжзийклмнопрстуфхцчшщъыьэюя'].map((letter, i) => [letter, transliteration[i]]));

export function anchorFor(name, items) {
    const base = name.toLowerCase().replace(/[а-яё]/g, letter => letters[letter])
        .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section';
    const used = new Set(items.map(item => item.anchor));
    let anchor = base;
    for (let i = 2; used.has(anchor); i++) anchor = base + '-' + i;
    return anchor;
}

export function navigationArgs(tabs) {
    const names = tabs ? ['На море', 'В горах'] : ['Номера', 'Питание'];
    return {
        label: tabs ? 'Варианты отдыха' : 'Разделы страницы', shape: 'pill', size: 'large',
        sections: true, wrapSection: true, editing: '',
        items: names.map((name, i) => ({
            uid: 'item-' + i, name, disabled: false, manual: false, anchor: anchorFor(name, []),
            'icon-prefix': '', 'icon-suffix': '',
            blocks: [{ uid: 'block-' + i, kind: 'tag', args: {
                text: (tabs ? ['Песчаный пляж', 'Пешие маршруты'] : ['Вид на море', 'Всё включено'])[i],
                icon: '', wrapSection: false,
            } }],
        })),
    };
}

export function itemError(item, args, tabs) {
    if (!item.name.trim()) return 'Введите название.';
    if (!tabs) {
        if (!/^[a-zA-Z0-9_-]+$/.test(item.anchor)) return 'Укажите якорь из латинских букв, цифр, дефисов и подчёркиваний.';
        if (args.items.some(other => other !== item && other.anchor === item.anchor)) return 'Якорь уже используется.';
        if (!args.sections) return;
    }
    for (const [i, block] of item.blocks.entries()) {
        const error = blockError(block);
        if (error) return blockNames[block.kind] + ' №' + (i + 1) + '. ' + error;
    }
}

export function navigationError(args, tabs) {
    if (!args.items.length) return tabs ? 'Добавьте вкладку.' : 'Добавьте раздел.';
    if (tabs && args.items.every(item => item.disabled)) return 'Включите хотя бы одну вкладку.';
    for (const [i, item] of args.items.entries()) {
        const error = itemError(item, args, tabs);
        if (error) return (tabs ? 'Вкладка ' : 'Раздел ') + (item.name.trim() || '№' + (i + 1)) + '. ' + error;
    }
}
