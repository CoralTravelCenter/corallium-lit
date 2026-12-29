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

const settings = { category: 'Настройки компонента' };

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
        trait: { name: labels.trait, table: settings, control: 'select', options: trait },
        shape: { name: labels.shape, table: settings, control: 'select', options: shape },
        size: { name: labels.size, table: settings, control: 'select', options: size },
        disabled: { name: labels.disabled, table: settings, control: 'boolean' },
        'icon-prefix': { name: labels['icon-prefix'], table: settings, control: 'text' },
        'icon-suffix': { name: labels['icon-suffix'], table: settings, control: 'text' },
        action: {
            name: labels.action, table: { category: 'Настройки примера' }, options: ['button', 'a'],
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
    tags: ['!dev'],
    ...Example,
    name: 'Иконки по обе стороны текста',
    args: { 'icon-prefix': 'transportation-plane-regular', 'icon-suffix': 'ui--rightarrow--regular' },
};

export const Builder = {
    name: 'Конструктор',
    parameters: { controls: { disable: true }, coralBuilder: true },
    args: { actionLabel: 'Забронировать', wrapSection: true },
    render: (args, context) => renderComponent({ ...args, action: 'button' }, context, element => {
        const button = element.querySelector('button');
        button.textContent = args.actionLabel.trim() || 'Забронировать';
        if (args.wrapSection) {
            const section = element.ownerDocument.createElement('section');
            section.className = 'corallium coral-text-base';
            element.replaceChildren('\n        ', button, '\n    ');
            element.replaceWith(section);
            section.append('\n    ', element, '\n');
        }
    }),
    play: async ({ canvas, args }) => {
        const button = canvas.getByRole('button', { name: args.actionLabel.trim() || 'Забронировать' });
        await expect(button).toBeVisible();
        await expect(Boolean(button.closest('section.corallium'))).toBe(args.wrapSection);
        await expect(button.closest('coral-button').hasAttribute('disabled')).toBe(args.disabled);
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
};
