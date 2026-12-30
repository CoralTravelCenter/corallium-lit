import { builderParameters, checkVisual, renderVisual, visualArgs } from './builder.js';
import { typographyArgs } from './typography.js';
import '../src/coral/lib/components/CoralImage/CoralImage.ts';
import { expect } from 'storybook/test';
import { componentDocs, controlsFor, renderComponent, useFeaturePlacement } from './component.js';

export default {
    id: 'coral-image',
    title: 'Изображения и баннеры/Изображение',
    component: 'coral-image',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

const controls = controlsFor('coral-image', { feature: '', extraFeature: '' });
controls.argTypes['geotag-place'].if = { arg: 'geotag' };
controls.args.hasFeatures = false;
controls.argTypes['features-place'].if = { arg: 'hasFeatures' };
const corners = {
    'start start': 'Сверху слева', 'start end': 'Сверху справа',
    'end start': 'Снизу слева', 'end end': 'Снизу справа',
};
for (const key of ['geotag-place', 'features-place']) {
    controls.argTypes[key].control = { type: 'select', labels: corners };
}

function prepareImage(image, args) {
    if (!args.geotag) image.removeAttribute('geotag-place');
    const features = [args.feature, args.extraFeature].filter(Boolean);
    if (!features.length) image.removeAttribute('features-place');
    for (const text of features) {
        const feature = image.ownerDocument.createElement('coral-feature');
        feature.slot = 'features';
        feature.textContent = text;
        image.append('\n        ', feature);
    }
    if (features.length) image.append('\n    ');
}

export const Example = {
    name: 'Изображение',
    ...controls,
    render: (args, context) => {
        useFeaturePlacement(Boolean(args.feature || args.extraFeature));
        return renderComponent(args, context, prepareImage);
    },
    play: async ({ canvasElement, canvas, args, globals }) => {
        args = typographyArgs(args, globals);
        const image = canvasElement.querySelector('coral-image');
        await image.updateComplete;
        const photo = image.shadowRoot.querySelector('img');
        await expect(photo).toBeVisible();
        await expect(photo).toHaveAttribute('alt', args.alt);
        const label = image.shadowRoot.querySelector('[part="geotag-label"]');
        if (args.geotag) await expect(label).toHaveTextContent(args.geotag.replaceAll('\u00a0', ' '));
        else await expect(label).toBeNull();
        const features = image.querySelectorAll('[slot="features"]');
        await expect([...features].map(item => item.textContent)).toEqual([args.feature, args.extraFeature].filter(Boolean));
        for (const feature of features) await expect(feature).toBeVisible();
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
};

export const Geotag = {
    tags: ['!dev'],
    ...Example,
    name: 'Геометка',
    args: { ...Example.args, geotag: 'Сочи', 'geotag-place': 'end end' },
};

export const Features = {
    tags: ['!dev'],
    ...Example,
    name: 'Характеристики отеля',
    args: { ...Example.args, hasFeatures: true, feature: 'Первая береговая линия', extraFeature: 'Открытый бассейн' },
};

export const Resort = {
    tags: ['!dev'],
    ...Example,
    name: 'Геометка и характеристики',
    args: { ...Features.args, geotag: 'Сочи', 'features-place': 'start end' },
};

export const Builder = {
    name: 'Конструктор',
    parameters: builderParameters,
    args: visualArgs('coral-image', controls.args.src, controls.args.alt),
    render: renderVisual,
    play: checkVisual,
};

export const MissingAlt = {
    ...Builder, tags: ['!dev'], name: 'Без описания фотографии',
    args: { ...Builder.args, alt: '', decorative: false },
};
