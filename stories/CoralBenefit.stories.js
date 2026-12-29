import { typographyArgs } from './typography.js';
import '../src/coral/lib/components/CoralBenefit/CoralBenefit.ts';
import { builderParameters, checkBuilder, renderCard } from './builder.js';
import { expect } from 'storybook/test';
import { componentDocs, controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-benefit',
    title: 'Иконки и метки/Преимущество',
    component: 'coral-benefit',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

export const Example = {
    name: 'Преимущество',
    ...controlsFor('coral-benefit', {
        heading: 'Всё для семейного отдыха',
        description: 'Детский клуб, бассейн и удобный выход на пляж.',
        symbol: ['ui--check--regular', 'ui--seawaves--regular', 'ui--calendar--regular', 'ui--map--solid'],
    }),
    render: renderComponent,
    play: async ({ canvasElement, canvas, args, globals }) => {
        args = typographyArgs(args, globals);
        const benefit = canvasElement.querySelector('coral-benefit');
        await benefit.updateComplete;
        await expect(benefit).toBeVisible();
        await expect(benefit.variant).toBe(args.variant);
        await expect(benefit.layout).toBe(args.layout);
        await expect(benefit.querySelector('h3').textContent).toBe(args.heading);
        await expect(benefit.querySelector('p').textContent).toBe(args.description);
        await expect(benefit.querySelector('coral-icon')).toHaveAttribute('icon', args.symbol);
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
};

export const Builder = {
    name: 'Конструктор',
    parameters: builderParameters,
    args: {
        variant: Example.args.variant, heading: Example.args.heading, layout: Example.args.layout,
        body: { answer: Example.args.description }, showIcon: true, wrapSection: true,
        graphic: {
            icon: Example.args.symbol, source: 'catalog', shape: 'pill',
        },
    },
    render: renderCard,
    play: async context => {
        const element = await checkBuilder(context);
        if (!element) return;
        await expect(element.variant).toBe(context.args.variant);
        await expect(Boolean(element.querySelector('coral-icon'))).toBe(context.args.showIcon);
        await expect(element.querySelector(context.args.body.lists?.some(Boolean) ? 'li' : 'p')).toBeInTheDocument();
        await expect(element.layout).toBe(context.args.layout);
    },
};

export const Accent = {
    tags: ['!dev'],
    ...Example,
    name: 'Акцентная подложка',
    args: {
        ...Example.args, variant: 'accent', symbol: 'ui--calendar--regular',
        heading: 'Поздний выезд', description: 'В день отъезда номер остаётся за вами до 18:00.',
    },
};

export const White = {
    tags: ['!dev'],
    ...Example,
    name: 'Нейтральная подложка',
    args: {
        ...Example.args, variant: 'white', symbol: 'ui--seawaves--regular',
        heading: 'Собственный пляж', description: 'Шезлонги, зонтики и полотенца для гостей отеля бесплатны.',
    },
};

export const Header = {
    tags: ['!dev'],
    ...Example,
    name: 'Иконка рядом с заголовком',
    args: { ...Example.args, layout: 'header' },
};

const groupControls = controlsFor('coral-benefit');

export const Package = {
    name: 'Преимущества тура',
    ...groupControls,
    parameters: {
        ...groupControls.parameters,
        exampleHtml: `<div style="display: grid; gap: 16px">
    <coral-benefit>
        <coral-icon slot="icon" icon="ui--map--solid" aria-hidden="true"></coral-icon>
        <h3 slot="headline">Трансфер до отеля</h3>
        <p>Водитель встретит вас в аэропорту и отвезёт прямо в отель.</p>
    </coral-benefit>
    <coral-benefit>
        <coral-icon slot="icon" icon="ui--check--regular" aria-hidden="true"></coral-icon>
        <h3 slot="headline">Экскурсия включена</h3>
        <p>На второй день гид проведёт прогулку по старому городу.</p>
    </coral-benefit>
</div>`,
    },
    render: renderComponent,
    play: async ({ canvasElement, args, globals }) => {
        args = typographyArgs(args, globals);
        const benefits = canvasElement.querySelectorAll('coral-benefit');
        await expect(benefits).toHaveLength(2);
        for (const benefit of benefits) {
            await benefit.updateComplete;
            await expect(benefit.querySelector('h3')).toBeVisible();
            await expect(benefit.variant).toBe(args.variant);
            await expect(benefit.layout).toBe(args.layout);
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
