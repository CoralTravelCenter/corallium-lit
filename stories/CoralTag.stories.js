import { typographyArgs } from './typography.js';
import '../src/coral/lib/components/CoralTag/CoralTag.ts';
import { builderParameters, checkBuilder, renderTag } from './builder.js';
import { expect } from 'storybook/test';
import { componentDocs, controlsFor, renderComponent } from './component.js';

const { args, argTypes, parameters } = controlsFor('coral-tag');

export default {
    id: 'coral-tag',
    title: 'Иконки и метки/Метка',
    component: 'coral-tag',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

export const Example = {
    name: 'Метка',
    args: { ...args, text: 'Первая береговая линия' },
    argTypes: {
        ...argTypes,
        text: { name: 'Текст метки', table: { category: 'Содержимое' }, control: 'text' },
        icon: {
            ...argTypes.icon,
            control: { type: 'select', labels: {
                'ui--map--solid': 'Карта', 'ui--sunlight--regular': 'Солнце',
                'ui--seawaves--regular': 'Волны', 'ui--calendar--regular': 'Календарь', '': 'Без иконки',
            } },
        },
    },
    parameters: { controls: { include: [...parameters.controls.include, 'text', 'Текст метки'] } },
    render: renderComponent,
    play: async ({ canvasElement, canvas, args, globals }) => {
        args = typographyArgs(args, globals);
        const tag = canvasElement.querySelector('coral-tag');
        await tag.updateComplete;
        await expect(tag).toBeVisible();
        await expect(tag.textContent).toBe(args.text);
        const icon = tag.shadowRoot.querySelector('coral-icon');
        if (args.icon) await expect(icon).toHaveAttribute('icon', args.icon);
        else await expect(icon).toBeNull();
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
};

export const Builder = {
    name: 'Конструктор',
    parameters: builderParameters,
    args: { ...Example.args, wrapSection: true },
    render: renderTag,
    play: async context => {
        const element = await checkBuilder(context);
        if (!element) return;
        await expect(element.textContent).toBe(typographyArgs(context.args, context.globals).text);
        await expect(element.getAttribute('icon') ?? '').toBe(context.args.icon);
    },
};

export const WithoutIcon = {
    tags: ['!dev'],
    ...Example,
    name: 'Без иконки',
    args: { ...Example.args, icon: '', text: 'Всё включено' },
};

export const Beach = {
    tags: ['!dev'],
    ...Example,
    name: 'Пляж отеля',
    args: { ...Example.args, icon: 'ui--seawaves--regular', text: 'Собственный пляж' },
};

export const EarlyBooking = {
    tags: ['!dev'],
    ...Example,
    name: 'Условия бронирования',
    args: { ...Example.args, icon: 'ui--calendar--regular', text: 'Раннее бронирование' },
};
