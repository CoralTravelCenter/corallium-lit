import { builderParameters, checkVisual, renderVisual, visualArgs } from './builder.js';
import { typographyArgs } from './typography.js';
import '../src/coral/lib/components/CoralMainBanner/CoralMainBanner.ts';
import { containerBreakpoints, validLayoutKeys } from '../src/common/types.ts';
import { expect, waitFor } from 'storybook/test';
import { componentDocs, controlsFor, renderComponent } from './component.js';
import { campaignBanner, examples } from './examples.js';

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
    for (const [key, arg] of Object.entries({ 'preface-width': 'eyebrow', 'line-width': 'heading', 'subline-width': 'caption' })) {
        controls.argTypes[key].if = { arg };
    }
    const weight = controls.argTypes['line-weight'];
    weight.if = { arg: 'heading' };
    weight.options = [...weight.options].sort((a, b) => a - b);
    weight.control = {
        type: 'select',
        labels: {
            300: '300 — Light', 400: '400 — Regular', 500: '500 — Medium',
            600: '600 — SemiBold', 700: '700 — Bold', 800: '800 — ExtraBold',
        },
    };
    controls.args.theme = theme;
    if (controls.argTypes.narrowTone) controls.argTypes.narrowTone.if = { arg: 'narrowSrc' };
    for (const key of ['lightSrc', 'lightTone', 'darkSrc', 'darkTone']) {
        if (controls.argTypes[key]) controls.argTypes[key].if = { arg: 'theme', neq: key.startsWith('light') ? 'dark' : 'light' };
    }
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

async function checkWidths(banner, args) {
    const weight = args.heading ? args['line-weight'] : 600;
    await expect(banner.getAttribute('line-weight')).toBe(weight === 600 ? null : String(weight));
    await expect(getComputedStyle(banner.shadowRoot.querySelector('[part="stack"]')).overflow).toBe('clip');
    for (const [slot, text] of [['preface', args.eyebrow], ['line', args.heading], ['subline', args.caption]]) {
        const key = slot + '-width';
        const values = String(args[key] ?? '').split('/').map(Number);
        const enabled = value => Number.isFinite(value) && value > 0;
        const included = text && values.some(enabled);
        await expect(banner.getAttribute(key)).toBe(included ? args[key] : null);
        const element = banner.querySelector(`[slot="${slot}"]`);
        if (!element) continue;
        await waitFor(() => {
            const width = banner.shadowRoot.querySelector('[part~="root"]').getBoundingClientRect().width;
            const index = validLayoutKeys.filter(key => width >= containerBreakpoints[key]).length - 1;
            if (slot === 'line') {
                expect(element.tagName).toBe('H1');
                const style = getComputedStyle(element);
                expect(style.fontWeight).toBe(String(weight));
                const size = parseFloat(style.fontSize);
                expect([28, 32, 40, 56]).toContain(size);
                expect(size).toBeLessThanOrEqual([28, 32, 40, 40, 56][index]);
                expect(style.lineHeight).toBe(size + 8 + 'px');
            }
            const active = values[index] ?? values.at(-1);
            expect(getComputedStyle(element).maxWidth === 'none').toBe(!enabled(active));
        });
    }
}

export const Example = {
    name: 'Главный баннер',
    ...bannerControls({ ...campaign, ...details }),
    render: (args, context) => renderComponent(args, context, prepareBanner),
    play: async ({ canvasElement, canvas, args, globals }) => {
        args = typographyArgs(args, globals);
        const banner = canvasElement.querySelector('coral-main-banner');
        await banner.updateComplete;
        await checkWidths(banner, args);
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
    tags: ['!dev'],
    ...Example,
    name: 'Надзаголовок и пояснение',
    args: { ...Example.args, eyebrow: 'Отдых в России', caption: 'Зимние каникулы в горах' },
};

export const Geotag = {
    tags: ['!dev'],
    ...Example,
    name: 'Геометка на баннере',
    args: { ...Wording.args, location: 'Красная Поляна' },
};

export const OneAction = {
    tags: ['!dev'],
    ...Example,
    name: 'Одна кнопка',
    args: { ...Geotag.args, actionLabel: 'Найти тур' },
};

export const TwoActions = {
    tags: ['!dev'],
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
        ...campaign, 'line-width': '0 / 18 / 24', caption: 'Лучшие предложения на отдых до конца года', actionLabel: 'Выбрать тур',
    }),
    name: 'Адаптивное фото и текст',
    render: (args, context) => renderComponent(args, context, (banner, values) => prepareBanner(banner, values, true)),
};

const nlp = bannerControls({
    src: examples['coral-image'].controls.src, alt: examples['coral-image'].controls.alt,
    heading: 'Отдых на побережье Сочи', caption: 'Выберите отель у моря и даты поездки', actionLabel: 'Выбрать тур',
}, 'inherit');

export const Nlp = {
    name: 'NLP — одна фотография',
    ...nlp,
    parameters: {
        controls: { ...nlp.parameters.controls, exclude: ['theme', nlp.argTypes.theme.name, 'preface-width', nlp.argTypes['preface-width'].name] },
        exampleHtml: `<coral-main-banner variant="nlp">
    <coral-image slot="visual"></coral-image>
    <h1 slot="line"></h1>
    <p slot="subline"></p>
    <coral-button slot="actions" size="medium / medium / large"><button type="button"></button></coral-button>
</coral-main-banner>`,
    },
    render: (args, context) => renderComponent(args, context, banner => {
        const image = banner.querySelector('coral-image');
        image.setAttribute('src', args.src);
        image.setAttribute('alt', args.alt);
        banner.querySelector('[slot="line"]').textContent = args.heading;
        const caption = banner.querySelector('[slot="subline"]');
        if (args.caption) caption.textContent = args.caption;
        else caption.remove();
        const action = banner.querySelector('[slot="actions"]');
        if (args.actionLabel) action.querySelector('button').textContent = args.actionLabel;
        else action.remove();
    }),
    play: async ({ canvasElement, canvas, args, globals }) => {
        args = typographyArgs(args, globals);
        const banner = canvasElement.querySelector('coral-main-banner');
        await banner.updateComplete;
        await checkWidths(banner, args);
        await expect(banner.variant).toBe('nlp');
        await expect(banner.querySelectorAll('coral-image')).toHaveLength(1);
        const root = banner.shadowRoot;
        const [image] = root.querySelector('slot[name="visual"]').assignedElements();
        await expect(image).toHaveAttribute('src', args.src);
        await expect(image).toHaveAttribute('alt', args.alt);
        await expect(banner.querySelector('[slot="subline"]')?.textContent ?? '').toBe(args.caption);
        await expect(banner.querySelector('button')?.textContent ?? '').toBe(args.actionLabel);
        const info = root.querySelector('[part="info"]').getBoundingClientRect();
        const photo = root.querySelector('[part="visual"]').getBoundingClientRect();
        const wide = root.querySelector('[part="stack"]').getBoundingClientRect().width >= 864;
        await expect(wide ? photo.left >= info.right : photo.top >= info.bottom).toBe(true);
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
};

const fitHeading = 'Путешествие на подводной лодке в Хургаде: полный гид, история и советы для путешественников';

async function checkFit({ canvasElement }) {
    const banner = canvasElement.querySelector('coral-main-banner');
    const demo = banner.closest('.demo');
    const heading = banner.querySelector('h1[slot="line"]');
    const original = heading.innerHTML;
    await banner.ownerDocument.fonts.ready;
    const visible = () => banner.shadowRoot.querySelector('.line-copy') ?? heading;
    const wholeWordsFit = element => {
        const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            for (const match of node.textContent.matchAll(/[\p{L}\p{N}]+/gu)) {
                const range = document.createRange();
                range.setStart(node, match.index);
                range.setEnd(node, match.index + match[0].length);
                const rects = [...range.getClientRects()].filter(rect => rect.width && rect.height);
                const bounds = element.getBoundingClientRect();
                if (rects.some(rect => rect.left < bounds.left - 1 || rect.right > bounds.right + 1 ||
                    Math.abs((rect.top + rect.bottom) - (rects[0].top + rects[0].bottom)) >
                    Math.min(rect.height, rects[0].height))) return false;
            }
        }
        return true;
    };
    try {
        // The viewport stays desktop-sized; resize only the component's container.
        for (const width of [390, 700, 1100, 1370, 390]) {
            demo.style.width = width + 'px';
            demo.style.maxWidth = 'none';
            await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
            await waitFor(() => {
                const element = visible();
                const size = parseFloat(getComputedStyle(element).fontSize);
                expect([28, 32, 40, 56]).toContain(size);
                expect(getComputedStyle(element).lineHeight).toBe(size + 8 + 'px');
                expect(wholeWordsFit(element)).toBe(true);
                expect(heading.innerHTML).toBe(original);
                expect(banner.shadowRoot.querySelector('[part~="root"]').getBoundingClientRect().width)
                    .toBeLessThanOrEqual(demo.getBoundingClientRect().width);
                const copy = banner.shadowRoot.querySelector('.line-copy');
                if (copy) {
                    expect(copy).toHaveAttribute('aria-hidden', 'true');
                    expect(copy.inert).toBe(true);
                    expect(copy.querySelector('[id], a, button, [tabindex]')).toBeNull();
                    expect(size).toBe(28);
                }
            });
        }
        heading.textContent = 'для\u00a0путешественников';
        banner.lineWidth = 8;
        await waitFor(() => expect(banner.shadowRoot.querySelector('.line-copy')).toBeVisible());
        heading.remove();
        await waitFor(() => expect(banner.shadowRoot.querySelector('.line-copy')).toBeNull());
        banner.lineWidth = 0;
        heading.textContent = 'Море';
        banner.append(heading);
        demo.style.width = '1370px';
        await waitFor(() => {
            expect(getComputedStyle(heading).fontSize).toBe('56px');
            expect(banner.shadowRoot.querySelector('.line-copy')).toBeNull();
        });
        // Reconnecting must restore observers and recompute changed text.
        const next = banner.nextSibling;
        banner.remove();
        heading.innerHTML = original;
        demo.insertBefore(banner, next);
        await banner.updateComplete;
        await waitFor(() => expect(wholeWordsFit(visible())).toBe(true));
    } finally {
        banner.lineWidth = 0;
        if (!heading.parentNode) banner.append(heading);
        heading.innerHTML = original;
        demo.style.removeProperty('width');
        demo.style.removeProperty('max-width');
    }
}

export const FitCheck = {
    ...Example,
    name: 'Проверка подбора заголовка',
    tags: ['!dev'],
    args: { ...Example.args, ...details, heading: fitHeading },
    play: checkFit,
};

export const NlpFitCheck = {
    ...Nlp,
    name: 'Проверка подбора заголовка NLP',
    tags: ['!dev'],
    args: { ...Nlp.args, heading: fitHeading, caption: '', actionLabel: '' },
    play: checkFit,
};

export const Builder = {
    name: 'Конструктор',
    parameters: builderParameters,
    args: visualArgs('coral-main-banner', campaign.wideSrc, ''),
    render: renderVisual,
    play: checkVisual,
};

export const BuilderNlp = {
    ...Builder, tags: ['!dev'], name: 'NLP с сохранёнными настройками стандартного баннера',
    args: { ...Builder.args, variant: 'nlp', preface: 'Спецпредложение', separate: true, responsive: true },
    play: async context => {
        await checkVisual(context);
        const banner = context.canvasElement.querySelector('coral-main-banner');
        await expect(banner.querySelector('[slot="visual"]')).toBeVisible();
        await expect(banner.querySelector('[slot="preface"]')).toBeNull();
    },
};
