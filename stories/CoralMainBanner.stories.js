import '../src/coral/lib/components/CoralMainBanner/CoralMainBanner.ts';
import { expect, waitFor } from 'storybook/test';
import { componentDocs, controlsFor, renderComponent } from './component.js';
import { campaignBanner } from './examples.js';

export default {
    id: 'coral-main-banner',
    title: 'Изображения и баннеры/Главный баннер',
    component: 'coral-main-banner',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

const mountains = 'https://b2ccdn.coral.ru/content/img/gid_po_otdyhu/banner_gorn_turkey_';
const campaign = {
    wideSrc: campaignBanner + '.webp', tone: ['light', 'dark'],
    narrowSrc: campaignBanner + '_mo.webp', narrowTone: ['dark', 'light'],
    heading: 'Предновогодние\nскидки',
};
const details = { eyebrow: '', caption: '', location: '', actionLabel: '', secondLabel: '' };

function bannerControls(content, theme = 'light') {
    const controls = controlsFor('coral-main-banner', { theme: ['light', 'dark', 'inherit'], ...content });
    controls.args.theme = theme;
    controls.argTypes.theme.control = {
        type: 'select', labels: { light: 'Светлая', dark: 'Тёмная', inherit: 'Для 2 тем' },
    };
    const toneControl = {
        type: 'select', labels: { dark: 'Тёмный фон, светлый текст', light: 'Светлый фон, тёмный текст' },
    };
    for (const key of ['tone', 'narrowTone', 'lightTone', 'darkTone']) {
        if (controls.argTypes[key]) controls.argTypes[key].control = toneControl;
    }
    return controls;
}

function prepareBanner(banner, args, linkToHotels = false) {
    const create = tag => banner.ownerDocument.createElement(tag);
    for (const image of banner.querySelectorAll('coral-image')) {
        if (args.theme !== 'inherit' && !image.slot.endsWith('-' + args.theme)) {
            if (image.nextSibling?.nodeType === Node.TEXT_NODE) image.nextSibling.remove();
            image.remove();
            continue;
        }
        const dark = image.slot.endsWith('-dark');
        image.setAttribute('src', args.wideSrc ?? (dark ? args.darkSrc : args.lightSrc));
        image.setAttribute('tone', args.tone ?? (dark ? args.darkTone : args.lightTone));
        if (args.narrowSrc !== '') {
            const narrow = image.cloneNode();
            narrow.slot = image.slot.replace('wide', 'phone');
            if (args.narrowSrc) {
                narrow.setAttribute('src', args.narrowSrc);
                narrow.setAttribute('tone', args.narrowTone);
            }
            image.before(narrow, '\n    ');
        }
    }

    const title = banner.querySelector('[slot="line"]');
    title.replaceChildren();
    for (const [index, line] of args.heading.split('\n').entries()) {
        if (index) title.append(create('br'));
        title.append(line);
    }
    if (args.eyebrow) {
        const preface = create('span');
        preface.slot = 'preface';
        preface.textContent = args.eyebrow;
        title.before(preface, '\n    ');
    }
    if (!args.heading) title.remove();

    function appendSlot(tag, slot, text) {
        const element = create(tag);
        element.slot = slot;
        element.textContent = text;
        banner.append('    ', element, '\n');
        return element;
    }
    if (args.caption) appendSlot('p', 'subline', args.caption);
    if (args.location) appendSlot('span', 'geotag', args.location);
    const labels = [args.actionLabel, args.secondLabel].filter(Boolean);
    if (labels.length) {
        const group = appendSlot('coral-button-group', 'actions', '');
        if (linkToHotels || labels.length > 1) group.setAttribute('trait', 'pale');
        for (const [index, label] of labels.entries()) {
            const button = create('coral-button');
            if (labels.length > 1 && index === 0) button.setAttribute('primary', '');
            const action = create(linkToHotels ? 'a' : 'button');
            if (linkToHotels) {
                button.setAttribute('trait', 'pale');
                action.setAttribute('href', '#hotels');
            } else action.type = 'button';
            action.textContent = label;
            button.append(action);
            group.append('\n        ', button);
        }
        group.append('\n    ');
    }
}

export const Example = {
    name: 'Главный баннер',
    ...bannerControls({ ...campaign, ...details }),
    render: (args, context) => renderComponent(args, context, prepareBanner),
    play: async ({ canvasElement, canvas, args }) => {
        const banner = canvasElement.querySelector('coral-main-banner');
        await banner.updateComplete;
        const slots = { preface: args.eyebrow, line: args.heading, subline: args.caption, geotag: args.location };
        for (const [slot, text] of Object.entries(slots)) {
            const element = banner.querySelector(`[slot="${slot}"]`);
            if (text) {
                await expect(element).toBeVisible();
                await expect(element.textContent).toBe(slot === 'line' ? text.replaceAll('\n', '') : text);
            } else await expect(element).toBeNull();
        }
        await expect(banner.querySelector('coral-image[style]')).toBeNull();
        const themes = args.theme === 'inherit' ? ['light', 'dark'] : [args.theme];
        const sizes = args.narrowSrc === '' ? ['wide'] : ['phone', 'wide'];
        await expect(banner.getAttribute('theme')).toBe(args.theme === 'inherit' ? null : args.theme);
        await expect([...banner.querySelectorAll('coral-image')].map(image => image.slot))
            .toEqual(themes.flatMap(theme => sizes.map(size => `visual-${size}-${theme}`)));
        const wording = banner.shadowRoot.querySelector('[part="wording"]');
        const root = banner.shadowRoot.querySelector('[part~="root"]');
        const phone = Boolean(args.narrowSrc) && root.getBoundingClientRect().width < 608;
        await waitFor(() => {
            const image = banner.shadowRoot.querySelector('[part="visual"] slot').assignedElements()[0];
            const themedSrc = image.slot.endsWith('-dark') ? args.darkSrc : args.lightSrc;
            const themedTone = image.slot.endsWith('-dark') ? args.darkTone : args.lightTone;
            const tone = phone ? args.narrowTone : args.tone ?? themedTone;
            expect(image.getAttribute('src')).toBe(phone ? args.narrowSrc : args.wideSrc ?? themedSrc);
            expect(image.getAttribute('tone')).toBe(tone);
            expect(wording).toHaveClass(tone === 'dark' ? 'light' : 'dark');
        });
        const actions = banner.querySelectorAll('button, a');
        await expect([...actions].map(action => action.textContent)).toEqual([args.actionLabel, args.secondLabel].filter(Boolean));
        for (const action of actions) await expect(action).toBeVisible();
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
};

export const Wording = {
    ...Example,
    name: 'Надзаголовок и пояснение',
    args: { ...Example.args, eyebrow: 'Отдых в России', caption: 'Зимние каникулы в горах' },
};

export const Geotag = {
    ...Example,
    name: 'Геометка на баннере',
    args: { ...Wording.args, location: 'Красная Поляна' },
};

export const OneAction = {
    ...Example,
    name: 'Одна кнопка',
    args: { ...Geotag.args, actionLabel: 'Найти тур' },
};

export const TwoActions = {
    ...Example,
    name: 'Две кнопки',
    args: { ...OneAction.args, secondLabel: 'Выбрать отель' },
};

export const Themes = {
    ...Example,
    name: 'Разные фото для каждой темы',
    ...bannerControls({
        lightSrc: mountains + '6.webp', lightTone: ['light', 'dark'],
        darkSrc: mountains + '7.webp', darkTone: ['dark', 'light'],
        ...details, eyebrow: 'Турция', heading: 'В горы',
    }, 'inherit'),
};

export const Responsive = {
    ...Example,
    ...bannerControls({
        ...campaign, caption: 'Лучшие предложения на отдых до конца года', actionLabel: 'Выбрать тур',
    }),
    name: 'Адаптивное фото и текст',
    render: (args, context) => renderComponent(args, context, (banner, values) => prepareBanner(banner, values, true)),
};
