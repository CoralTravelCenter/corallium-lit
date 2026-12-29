import '../src/coral/lib/components/CoralPager/CoralPager.ts';
import { expect } from 'storybook/test';
import { controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-pager',
    title: 'Слайдер/Индикатор страниц',
    component: 'coral-pager',
    tags: ['!dev'],
};

const controls = controlsFor('coral-pager');
controls.argTypes.shifters.if = { arg: 'scale', neq: 'off' };
controls.argTypes.scale.control = { type: 'select', labels: {
    discrete: 'Точки', continuous: 'Непрерывная шкала', off: 'Без шкалы',
} };
controls.argTypes.shifters.control = { type: 'select', labels: { on: 'Показать', off: 'Скрыть' } };

export const Example = {
    name: 'Индикатор страниц',
    ...controls,
    render: renderComponent,
    play: async ({ canvasElement, canvas, userEvent, args }) => {
        const pager = canvasElement.querySelector('coral-pager');
        await pager.updateComplete;
        await expect(canvas.getByText('Скопировать')).toBeVisible();
        const root = pager.shadowRoot;
        if (args.scale === 'discrete') {
            const [first, second] = root.querySelectorAll('[part~="dot"]');
            await userEvent.click(second);
            await expect(second).toHaveAttribute('aria-current', 'true');
            await userEvent.click(first);
            await expect(first).toHaveAttribute('aria-current', 'true');
        }
        if (args.scale === 'off') await expect(root.querySelector('[part~="scale"]')).toBeNull();
        const arrows = root.querySelectorAll('coral-nav-button');
        await expect(arrows).toHaveLength(args.scale === 'off' || args.shifters === 'on' ? 2 : 0);
        if (!arrows.length) return;
        const [prev, next] = [...arrows].map(arrow => arrow.shadowRoot.querySelector('button'));
        await expect(prev).toBeDisabled();
        const thumb = root.querySelector('[part="thumb"]');
        const start = thumb?.getBoundingClientRect().left;
        await userEvent.click(next);
        await expect(prev).toBeEnabled();
        if (args.scale === 'continuous') await expect(thumb.getBoundingClientRect().left).toBeGreaterThan(start);
        await userEvent.click(prev);
        await expect(prev).toBeDisabled();
        if (args.scale === 'continuous') await expect(thumb.getBoundingClientRect().left).toBe(start);
    },
};

export const Continuous = {
    tags: ['!dev'],
    ...Example,
    name: 'Непрерывная шкала',
    args: { ...Example.args, scale: 'continuous' },
};

export const Arrows = {
    tags: ['!dev'],
    ...Example,
    name: 'Только стрелки',
    args: { ...Example.args, scale: 'off' },
};
