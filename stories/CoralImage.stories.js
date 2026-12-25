import '../src/coral/lib/components/CoralImage/CoralImage.ts';
import { expect } from 'storybook/test';
import { componentDocs, controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-image',
    title: 'Изображения и баннеры/Изображение',
    component: 'coral-image',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

const controls = controlsFor('coral-image', { feature: '', extraFeature: '' });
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
    render: (args, context) => renderComponent(args, context, prepareImage),
    play: async ({ canvasElement, canvas, args }) => {
        const image = canvasElement.querySelector('coral-image');
        await image.updateComplete;
        const photo = image.shadowRoot.querySelector('img');
        await expect(photo).toBeVisible();
        await expect(photo).toHaveAttribute('alt', args.alt);
        const label = image.shadowRoot.querySelector('[part="geotag-label"]');
        if (args.geotag) await expect(label).toHaveTextContent(args.geotag);
        else await expect(label).toBeNull();
        const features = image.querySelectorAll('[slot="features"]');
        await expect([...features].map(item => item.textContent)).toEqual([args.feature, args.extraFeature].filter(Boolean));
        for (const feature of features) await expect(feature).toBeVisible();
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
};

export const Geotag = {
    ...Example,
    name: 'Геометка',
    args: { ...Example.args, geotag: 'Сочи', 'geotag-place': 'end end' },
};

export const Features = {
    ...Example,
    name: 'Характеристики отеля',
    args: { ...Example.args, feature: 'Первая береговая линия', extraFeature: 'Открытый бассейн' },
};

export const Resort = {
    ...Example,
    name: 'Геометка и характеристики',
    args: { ...Features.args, geotag: 'Сочи', 'features-place': 'start end' },
};
