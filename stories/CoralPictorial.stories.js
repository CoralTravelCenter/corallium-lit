import { builderParameters, checkVisual, renderVisual, visualArgs } from './builder.js';
import { typographyArgs } from './typography.js';
import '../src/coral/lib/components/CoralPictorial/CoralPictorial.ts';
import { expect, waitFor } from 'storybook/test';
import { componentDocs, controlsFor, renderComponent, useFeaturePlacement } from './component.js';
import { examples } from './examples.js';

export default {
    id: 'coral-pictorial',
    title: 'Карточки и контент/Карточка с изображением',
    component: 'coral-pictorial',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

function prepareCard(card, args) {
    const image = card.querySelector('coral-image');
    image.setAttribute('src', args.src);
    image.setAttribute('alt', args.alt);
    if (args.narrowSrc) {
        const narrow = image.cloneNode();
        narrow.slot = 'visual-phone';
        narrow.setAttribute('src', args.narrowSrc);
        image.before(narrow, '\n    ');
    }
}

export const Example = {
    name: 'Карточка с изображением',
    ...controlsFor('coral-pictorial', {
        titleText: 'Mantera Resort & Congress', description: 'Отдых у моря, прогулки по набережной и завтрак с видом на горы.',
        actionLabel: 'Выбрать отель', src: examples['coral-image'].controls.src, alt: 'Курорт Mantera на берегу моря',
        narrowSrc: '',
    }),
    render: (args, context) => renderComponent(args, context, prepareCard),
    play: async ({ canvasElement, canvas, args, globals }) => {
        args = typographyArgs(args, globals);
        const card = canvasElement.querySelector('coral-pictorial');
        await card.updateComplete;
        await expect(card.shadowRoot.querySelector('[part~="card"]')).toHaveClass(args.trait, args.layout);
        await expect(card.querySelector('h3')?.textContent ?? '').toBe(args.titleText);
        await expect(card.querySelector('button')?.textContent ?? '').toBe(args.actionLabel);
        const image = card.shadowRoot.querySelector('[part="visual"] slot').assignedElements()[0];
        await expect(image.getAttribute('src')).toBe(image.slot === 'visual-phone' ? args.narrowSrc : args.src);
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
};

const corners = {
    'start start': 'Сверху слева', 'start end': 'Сверху справа',
    'end start': 'Снизу слева', 'end end': 'Снизу справа',
};
const position = { control: { type: 'select', labels: corners }, options: Object.keys(corners) };
const iconLabels = {
    'ui--seawaves--regular': 'Волны', 'ui--sunlight--regular': 'Солнце',
    'ui--map--solid': 'Карта', 'ui--calendar--regular': 'Календарь', '': 'Без иконки',
};
const tagIcon = { control: { type: 'select', labels: iconLabels }, options: Object.keys(iconLabels) };
const tagControls = {
    firstTag: { name: 'Первый тег', control: 'text' },
    firstTagIcon: { name: 'Иконка первого тега', ...tagIcon },
    secondTag: { name: 'Второй тег', control: 'text' },
    secondTagIcon: { name: 'Иконка второго тега', ...tagIcon },
    tagsPlace: { name: 'Положение тегов', ...position },
    geotag: { name: 'Геометка', control: 'text' },
    geotagPlace: { name: 'Положение геометки', ...position },
};

for (const field of Object.values(tagControls)) field.table = { category: 'Содержимое' };
tagControls.tagsPlace.if = { arg: 'hasFeatures' };
tagControls.firstTagIcon.if = { arg: 'firstTag' };
tagControls.secondTagIcon.if = { arg: 'secondTag' };
tagControls.geotagPlace.if = { arg: 'geotag' };

function prepareTaggedCard(card, args) {
    prepareCard(card, args);
    const labels = [[args.firstTag, args.firstTagIcon], [args.secondTag, args.secondTagIcon]].filter(([text]) => text);
    for (const image of card.querySelectorAll('coral-image')) {
        if (args.geotag) {
            image.setAttribute('geotag', args.geotag);
            image.setAttribute('geotag-place', args.geotagPlace);
        }
        if (!labels.length) continue;
        if (args.tagsPlace) image.setAttribute('features-place', args.tagsPlace);
        for (const [label, icon] of labels) {
            const tag = image.ownerDocument.createElement('coral-tag');
            tag.slot = 'features';
            if (icon) tag.setAttribute('icon', icon);
            tag.textContent = label;
            image.append('\n        ', tag);
        }
        image.append('\n    ');
    }
}

export const WithTags = {
    name: 'Карточка с тегами на фото',
    args: {
        ...Example.args, hasFeatures: true, firstTag: 'Первая береговая линия', secondTag: 'Открытый бассейн',
        firstTagIcon: 'ui--seawaves--regular', secondTagIcon: 'ui--sunlight--regular',
        tagsPlace: 'start start', geotag: 'Сочи', geotagPlace: 'end start',
    },
    argTypes: { ...Example.argTypes, ...tagControls },
    parameters: { controls: { include: [
        ...Example.parameters.controls.include,
        ...Object.entries(tagControls).flatMap(([key, field]) => [key, field.name]),
    ] } },
    render: (args, context) => {
        useFeaturePlacement(Boolean(args.firstTag || args.secondTag));
        return renderComponent(args, context, prepareTaggedCard);
    },
    play: async (context) => {
        await Example.play(context);
        const { canvasElement } = context;
        const args = typographyArgs(context.args, context.globals);
        const card = canvasElement.querySelector('coral-pictorial');
        const image = card.shadowRoot.querySelector('[part="visual"] slot').assignedElements()[0];
        await image.updateComplete;
        const tags = image.shadowRoot.querySelector('slot[name="features"]').assignedElements();
        await expect(tags.map(tag => tag.textContent)).toEqual([args.firstTag, args.secondTag].filter(Boolean));
        const icons = [args.firstTagIcon, args.secondTagIcon].filter((_, i) => [args.firstTag, args.secondTag][i]);
        for (const [index, tag] of tags.entries()) {
            await tag.updateComplete;
            await expect(tag).toBeVisible();
            const icon = tag.shadowRoot.querySelector('coral-icon');
            if (icons[index]) await expect(icon).toHaveAttribute('icon', icons[index]);
            else await expect(icon).toBeNull();
        }
        const place = image.shadowRoot.querySelector('[part="geotag-label"]');
        if (args.geotag) {
            await expect(place).toBeVisible();
            await expect(place.textContent).toBe(args.geotag);
        } else await expect(place).toBeNull();
    },
};

export const Vivid = {
    tags: ['!dev'],
    ...Example,
    name: 'Текст поверх фотографии',
    args: { ...Example.args, trait: 'vivid', 'info-fraction': '2/5' },
};

export const Reversed = {
    tags: ['!dev'],
    ...Example,
    name: 'Текст слева, фото справа',
    args: { ...Example.args, layout: 'alt', 'info-fraction': '1/3', titleText: 'Каникулы в Сочи' },
};

export const AutoHeight = {
    tags: ['!dev'],
    ...Example,
    name: 'Высота по содержимому',
    args: { ...Example.args, 'auto-height': true, titleText: 'Выходные у моря', description: 'Две ночи с завтраком.' },
};

export const WithoutAction = {
    tags: ['!dev'],
    ...Example,
    name: 'Без кнопки',
    args: { ...Example.args, actionLabel: '' },
};

export const Responsive = {
    ...Example,
    name: 'Фото для узкой карточки',
    args: {
        ...Example.args, titleText: 'Зимняя Турция',
        description: 'Выберите курорт для первых спусков или катания на сложных трассах.',
        src: 'https://b2ccdn.coral.ru/content/img/gid_po_otdyhu/banner_gorn_turkey_6.webp',
        narrowSrc: 'https://b2ccdn.coral.ru/content/img/gid_po_otdyhu/banner_gorn_turkey_5.webp',
        alt: 'Заснеженные склоны в Турции', actionLabel: 'Выбрать курорт',
    },
};

export const Builder = {
    name: 'Конструктор',
    parameters: builderParameters,
    args: visualArgs('coral-pictorial', Example.args.src, Example.args.alt),
    render: renderVisual,
    play: checkVisual,
};

export const BuilderResponsive = {
    ...Builder, tags: ['!dev'], name: 'Адаптивная карточка с группой кнопок',
    args: {
        ...Builder.args, actions: 'group', responsive: true, fraction: 'custom', custom: '2/5',
        photos: { ...Builder.args.photos, phone: { src: Responsive.args.narrowSrc } },
    },
    play: async context => {
        await checkVisual(context);
        const { canvas, canvasElement, userEvent } = context;
        await userEvent.click(canvas.getByRole('button', { name: 'Телефон' }));
        const card = canvasElement.querySelector('coral-pictorial');
        await waitFor(() => expect(card.shadowRoot.querySelector('[part="visual"] slot').name).toBe('visual-phone'));
        await expect(card.shadowRoot.querySelector('[part~="container"]').offsetWidth).toBe(390);
        await userEvent.click(canvas.getByRole('button', { name: 'Планшет' }));
        await waitFor(() => expect(card.shadowRoot.querySelector('[part="visual"] slot').name).toBe('visual-wide'));
        await expect(card.querySelector('coral-button-group')).toBeVisible();
        await expect(card).toHaveAttribute('info-fraction', '2/5');
        await expect(card.querySelector('[slot="visual-phone"]')).toHaveAttribute('src', Responsive.args.narrowSrc);
    },
};
