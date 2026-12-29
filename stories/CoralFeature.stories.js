import { typographyArgs } from './typography.js';
import '../src/coral/lib/components/CoralFeature/CoralFeature.ts';
import { builderParameters, checkBuilder, renderCard } from './builder.js';
import { expect } from 'storybook/test';
import { componentDocs, controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-feature',
    title: 'Иконки и метки/Характеристика',
    component: 'coral-feature',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

export const Example = {
    name: 'Характеристика',
    ...controlsFor('coral-feature', {
        description: 'До моря пять минут пешком',
        symbol: ['ui--seawaves--regular', 'ui--map--solid', 'ui--check--regular', 'ui--sunlight--regular'],
    }),
    render: renderComponent,
    play: async ({ canvasElement, canvas, args, globals }) => {
        args = typographyArgs(args, globals);
        const feature = canvasElement.querySelector('coral-feature');
        await feature.updateComplete;
        await expect(feature).toBeVisible();
        await expect(feature.variant).toBe(args.variant);
        await expect(feature.querySelector('p').textContent).toBe(args.description);
        await expect(feature.querySelector('coral-icon')).toHaveAttribute('icon', args.symbol);
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
};

export const Builder = {
    name: 'Конструктор',
    parameters: builderParameters,
    args: {
        variant: Example.args.variant,
        body: { answer: Example.args.description }, showIcon: true, wrapSection: true,
        graphic: {
            icon: Example.args.symbol, source: 'catalog', shape: 'pill', 'back-color': 'transparent', 'fore-color': 'currentColor',
        },
    },
    render: renderCard,
    play: async context => {
        const element = await checkBuilder(context);
        if (!element) return;
        await expect(element.variant).toBe(context.args.variant);
        await expect(Boolean(element.querySelector('coral-icon'))).toBe(context.args.showIcon);
        await expect(element.querySelector(context.args.body.lists?.some(Boolean) ? 'li' : 'p')).toBeInTheDocument();
    },
};

export const Plain = {
    tags: ['!dev'],
    ...Example,
    name: 'Без подложки',
    args: { ...Example.args, variant: 'plain', symbol: 'ui--map--solid', description: 'До центра Сочи 2 км' },
};

const groupControls = controlsFor('coral-feature');

export const Hotel = {
    name: 'Характеристики отеля',
    ...groupControls,
    parameters: {
        ...groupControls.parameters,
        exampleHtml: `<div style="display: flex; flex-wrap: wrap; gap: 12px">
    <coral-feature>
        <coral-icon slot="icon" icon="ui--seawaves--regular" back-color="transparent" fore-color="currentColor" aria-hidden="true"></coral-icon>
        <p>Пляж в 200 м от отеля</p>
    </coral-feature>
    <coral-feature>
        <coral-icon slot="icon" icon="ui--sunlight--regular" back-color="transparent" fore-color="currentColor" aria-hidden="true"></coral-icon>
        <p>Открытый бассейн с подогревом</p>
    </coral-feature>
    <coral-feature>
        <coral-icon slot="icon" icon="ui--check--regular" back-color="transparent" fore-color="currentColor" aria-hidden="true"></coral-icon>
        <p>Завтрак входит в стоимость</p>
    </coral-feature>
</div>`,
    },
    render: renderComponent,
    play: async ({ canvasElement, args, globals }) => {
        args = typographyArgs(args, globals);
        const features = canvasElement.querySelectorAll('coral-feature');
        await expect(features).toHaveLength(3);
        for (const feature of features) {
            await feature.updateComplete;
            await expect(feature.querySelector('p')).toBeVisible();
            await expect(feature.variant).toBe(args.variant);
        }
    },
};

export const IncludedList = {
    ...Builder,
    tags: ['!dev'],
    name: 'Список включённых услуг',
    args: { ...Builder.args, body: { answer: 'Завтрак\nТрансфер', lists: ['ul', 'ul'] } },
    play: async context => {
        await Builder.play(context);
        const items = context.canvasElement.querySelectorAll('ul > li');
        await expect(items).toHaveLength(2);
        await expect(items[1]).toHaveTextContent('Трансфер');
        await expect(items[1]).toBeVisible();
    },
};
