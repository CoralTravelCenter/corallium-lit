import '../src/coral/lib/components/CoralMainBanner/CoralMainBanner.ts';
import { expect, waitFor } from 'storybook/test';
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

function bannerControls(content = fields) {
    const controls = controlsFor('coral-main-banner', content);
    const toneControl = {
        type: 'select', labels: { dark: 'Тёмный фон, светлый текст', light: 'Светлый фон, тёмный текст' },
    };
    controls.argTypes.tone.control = toneControl;
    if (controls.argTypes.narrowTone) {
        controls.argTypes.tone.name = 'Тон фото от 608 px';
        controls.parameters.controls.include.push(controls.argTypes.tone.name);
        controls.argTypes.narrowTone.control = toneControl;
    }
    return controls;
}

function prepareBanner(banner, args) {
    const create = tag => banner.ownerDocument.createElement(tag);
    const responsive = 'wideSrc' in args;
    for (const image of banner.querySelectorAll('coral-image')) {
        const themedSrc = image.slot.endsWith('-dark') ? args.darkSrc : args.lightSrc;
        image.setAttribute('src', args.wideSrc ?? themedSrc);
        image.setAttribute('tone', args.tone);
        if (responsive) image.removeAttribute('style');
        else if (args.tone === 'light') image.setAttribute('style', 'filter:contrast(.66) brightness(1.2)');
        if (args.narrowSrc) {
            const narrow = image.cloneNode();
            narrow.slot = image.slot.replace('wide', 'phone');
            narrow.setAttribute('src', args.narrowSrc);
            narrow.setAttribute('tone', args.narrowTone);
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
        if (responsive || labels.length > 1) group.setAttribute('trait', 'pale');
        for (const [index, label] of labels.entries()) {
            const button = create('coral-button');
            if (labels.length > 1 && index === 0) button.setAttribute('primary', '');
            const action = create(responsive ? 'a' : 'button');
            if (responsive) {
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
                await expect(element.textContent).toBe(slot === 'line' ? text.replaceAll('\n', '') : text);
            } else await expect(element).toBeNull();
        }
        const wording = banner.shadowRoot.querySelector('[part="wording"]');
        const root = banner.shadowRoot.querySelector('[part~="root"]');
        const phone = Boolean(args.narrowSrc) && root.getBoundingClientRect().width < 608;
        await waitFor(() => {
            const image = banner.shadowRoot.querySelector('[part="visual"] slot').assignedElements()[0];
            const themedSrc = image.slot.endsWith('-dark') ? args.darkSrc : args.lightSrc;
            const tone = phone ? args.narrowTone : args.tone;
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

const campaign = 'https://b2ccdn.coral.ru/content/doc/action/content_main_banner';
export const Responsive = {
    ...Example,
    ...bannerControls({
        wideSrc: campaign + '.webp', tone: ['light', 'dark'],
        narrowSrc: campaign + '_mo.webp', narrowTone: ['dark', 'light'],
        heading: 'Предновогодние\nскидки', caption: 'Лучшие предложения на отдых до конца года',
        actionLabel: 'Выбрать тур',
    }),
    name: 'Адаптивное фото и текст',
};
