import '../src/coral/lib/components/CoralButton/CoralButton.ts';
import { expect } from 'storybook/test';
import { componentDocs, renderComponent } from './component.js';
import { examples } from './examples.js';

const { trait, shape, size } = examples['coral-button'].controls;
const defaults = examples['coral-button'].defaults;
const labels = {
    trait: 'Оформление', shape: 'Форма', size: 'Размер', disabled: 'Отключена',
    'icon-prefix': 'Иконка слева', 'icon-suffix': 'Иконка справа', action: 'Тип действия',
};

export default {
    id: 'coral-button',
    title: 'Кнопки/Кнопка',
    component: 'coral-button',
    tags: ['autodocs'],
    parameters: {
        docs: componentDocs,
        controls: { include: [...Object.keys(labels), ...Object.values(labels)] },
    },
    args: {
        trait: defaults.trait, shape: defaults.shape, size: defaults.size,
        disabled: false, 'icon-prefix': '', 'icon-suffix': '', action: 'button',
    },
    argTypes: {
        trait: { name: labels.trait, control: 'select', options: trait },
        shape: { name: labels.shape, control: 'select', options: shape },
        size: { name: labels.size, control: 'select', options: size },
        disabled: { name: labels.disabled, control: 'boolean' },
        'icon-prefix': { name: labels['icon-prefix'], control: 'text' },
        'icon-suffix': { name: labels['icon-suffix'], control: 'text' },
        action: {
            name: labels.action, options: ['button', 'a'],
            control: { type: 'select', labels: { button: '<button>', a: '<a>' } },
        },
    },
};

export const Example = {
    name: 'Кнопка',
    render: renderComponent,
    play: async ({ canvas, args }) => {
        const action = canvas.getByRole(args.action === 'a' ? 'link' : 'button', { name: 'Забронировать' });
        await expect(action).toBeVisible();
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
};

export const WithIcons = {
    ...Example,
    name: 'Иконки по обе стороны текста',
    args: { 'icon-prefix': 'transportation-plane-regular', 'icon-suffix': 'ui--rightarrow--regular' },
};
