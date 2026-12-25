import '../src/coral/lib/components/CoralIcon/CoralIcon.ts';
import { expect } from 'storybook/test';
import { componentDocs, controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-icon',
    title: 'Иконки и метки/Иконка',
    component: 'coral-icon',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

export const Example = {
    name: 'Иконка',
    ...controlsFor('coral-icon'),
    render: renderComponent,
    play: async ({ canvasElement, canvas, args }) => {
        const icon = canvasElement.querySelector('coral-icon');
        await icon.updateComplete;
        await expect(icon).toBeVisible();
        await expect(icon.src).toBe(args.src);
        await expect(icon.icon).toBe(args.icon);
        await expect(icon.shape).toBe(args.shape);
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
};

export const Portrait = {
    ...Example,
    name: 'Вертикальный символ',
    args: { ...Example.args, icon: 'users-male1_user-solid', 'symbol-size': '32px' },
};

export const Rounded = {
    ...Example,
    name: 'Скруглённая подложка',
    args: { ...Example.args, icon: 'ui--map--solid', shape: 'rounded', 'icon-size': '72px', 'symbol-size': '36px' },
};

export const CustomColors = {
    ...Example,
    name: 'Цвета подложки и символа',
    args: { ...Example.args, icon: 'ui--seawaves--regular', 'back-color': '#D7F5F2', 'fore-color': '#006660' },
};

export const CustomSvg = {
    ...Example,
    name: 'Свой SVG по адресу',
    args: { ...Example.args, icon: '', src: 'https://b2ccdn.coral.ru/content/lib/corallium/icons/ui--calendar--regular.svg' },
};
