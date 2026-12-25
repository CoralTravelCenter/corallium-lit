import '../src/coral/lib/components/CoralMainBanner/CoralMainBanner.ts';
import { expect } from 'storybook/test';
import { componentDocs, controlsFor, renderComponent } from './component.js';
import { examples } from './examples.js';

export default {
    id: 'coral-main-banner',
    title: 'Изображения и баннеры/Главный баннер',
    component: 'coral-main-banner',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

const resort = examples['coral-image'].controls.src;
const mountains = 'https://b2ccdn.coral.ru/content/img/gid_po_otdyhu/banner_gorn_turkey_';
const fields = {
    lightSrc: resort, darkSrc: resort, tone: ['dark', 'light'],
    eyebrow: '', heading: 'Море ближе, чем кажется', caption: '', location: '',
    actionLabel: '', secondLabel: '',
};

function bannerControls(extra = {}) {
    const controls = controlsFor('coral-main-banner', { ...fields, ...extra });
    controls.argTypes.tone.control = {
        type: 'select', labels: { dark: 'Тёмный фон, светлый текст', light: 'Светлый фон, тёмный текст' },
    };
    return controls;
}

function prepareBanner(banner, args) {
    const create = tag => banner.ownerDocument.createElement(tag);
    const images = banner.querySelectorAll('coral-image');
    for (const image of images) {
        image.setAttribute('src', image.slot.endsWith('-dark') ? args.darkSrc : args.lightSrc);
        if (args.tone === 'light') {
            image.setAttribute('tone', 'light');
            image.setAttribute('style', 'filter:contrast(.66) brightness(1.2)');
        }
        if (args.narrowSrc) {
            const narrow = image.cloneNode();
            narrow.slot = image.slot.replace('wide', 'phone');
            narrow.setAttribute('src', args.narrowSrc);
            image.before(narrow, '\n    ');
        }
    }

    const title = banner.querySelector('[slot="line"]');
    title.textContent = args.heading;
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
        if (labels.length > 1) group.setAttribute('trait', 'pale');
        for (const [index, label] of labels.entries()) {
            const button = create('coral-button');
            if (labels.length > 1 && index === 0) button.setAttribute('primary', '');
            const action = create('button');
            action.type = 'button';
            action.textContent = label;
            button.append(action);
            group.append('\n        ', button);
        }
        group.append('\n    ');
    }
}

export const Example = {
    name: 'Главный баннер',
    ...bannerControls(),
    render: (args, context) => renderComponent(args, context, prepareBanner),
    play: async ({ canvasElement, canvas, args }) => {
        const banner = canvasElement.querySelector('coral-main-banner');
        await banner.updateComplete;
        const slots = { preface: args.eyebrow, line: args.heading, subline: args.caption, geotag: args.location };
        for (const [slot, text] of Object.entries(slots)) {
            const element = banner.querySelector(`[slot="${slot}"]`);
            if (text) {
                await expect(element).toBeVisible();
                await expect(element.textContent).toBe(text);
            } else await expect(element).toBeNull();
        }
        const wording = banner.shadowRoot.querySelector('[part="wording"]');
        await expect(wording).toHaveClass(args.tone === 'dark' ? 'light' : 'dark');
        const image = banner.shadowRoot.querySelector('[part="visual"] slot').assignedElements()[0];
        await expect(image).toBeDefined();
        await expect(image.getAttribute('src')).toBe(image.slot.includes('-phone-') ? args.narrowSrc
            : image.slot.endsWith('-dark') ? args.darkSrc : args.lightSrc);
        const actions = banner.querySelectorAll('button');
        await expect([...actions].map(action => action.textContent)).toEqual([args.actionLabel, args.secondLabel].filter(Boolean));
        for (const action of actions) await expect(action).toBeVisible();
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
};

export const Wording = {
    ...Example,
    name: 'Надзаголовок и пояснение',
    args: { ...Example.args, eyebrow: 'Отдых в России', caption: 'Выберите отель на побережье Сочи' },
};

export const Geotag = {
    ...Example,
    name: 'Геометка на баннере',
    args: { ...Wording.args, location: 'Сочи' },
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
    args: {
        ...Example.args, eyebrow: 'Турция', heading: 'На лыжах в горы', tone: 'light',
        lightSrc: mountains + '6.webp', darkSrc: mountains + '7.webp',
    },
};

const responsive = bannerControls({ narrowSrc: mountains + '5.webp', previewWidth: ['396px', '100%'] });

export const Responsive = {
    ...Example,
    ...responsive,
    name: 'Фото для узкого контейнера',
    args: { ...responsive.args, ...Themes.args, tone: 'dark' },
};
