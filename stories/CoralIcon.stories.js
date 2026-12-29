import '../src/coral/lib/components/CoralIcon/CoralIcon.ts';
import { builderParameters, checkBuilder, renderIcon } from './builder.js';
import { expect } from 'storybook/test';
import { componentDocs, controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-icon',
    title: 'Иконки и метки/Иконка',
    component: 'coral-icon',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

const controls = controlsFor('coral-icon');
controls.argTypes.icon.if = { arg: 'src', truthy: false };

export const Example = {
    name: 'Иконка',
    ...controls,
    render: (args, context) => renderComponent({ ...args, icon: args.src ? '' : args.icon }, context),
    play: async ({ canvasElement, canvas, args }) => {
        const icon = canvasElement.querySelector('coral-icon');
        await icon.updateComplete;
        await expect(icon).toBeVisible();
        await expect(icon.src).toBe(args.src);
        await expect(icon.icon).toBe(args.src ? '' : args.icon);
        await expect(icon.shape).toBe(args.shape);
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
};

export const Builder = {
    name: 'Конструктор',
    parameters: builderParameters,
    args: {
        icon: Example.args.icon, source: 'catalog', src: '', shape: 'pill', box: '56', symbolSize: '24',
        'back-color': '', 'fore-color': '', wrapSection: true,
    },
    render: renderIcon,
    play: async context => {
        const element = await checkBuilder(context);
        if (!element) return;
        await expect(element).toBeVisible();
        const key = context.args.source === 'url' ? 'src' : 'icon';
        await expect(element).toHaveAttribute(key, context.args[key]);
    },
};

export const Portrait = {
    tags: ['!dev'],
    ...Example,
    name: 'Вертикальный символ',
    args: { ...Example.args, icon: 'users-male1_user-solid', 'symbol-size': '32px' },
};

export const Rounded = {
    tags: ['!dev'],
    ...Example,
    name: 'Скруглённая подложка',
    args: { ...Example.args, icon: 'ui--map--solid', shape: 'rounded', 'icon-size': '72px', 'symbol-size': '36px' },
};

export const CustomColors = {
    tags: ['!dev'],
    ...Example,
    name: 'Цвета подложки и символа',
    args: { ...Example.args, icon: 'ui--seawaves--regular', 'back-color': '#D7F5F2', 'fore-color': '#006660' },
};

export const CustomSvg = {
    ...Example,
    name: 'Свой SVG по адресу',
    args: { ...Example.args, icon: '', src: 'https://b2ccdn.coral.ru/content/lib/corallium/icons/ui--calendar--regular.svg' },
};
