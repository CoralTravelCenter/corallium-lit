import '../src/coral/lib/components/CoralPager/CoralPager.ts';
import { expect } from 'storybook/test';
import { componentDocs, controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-pager',
    title: 'Слайдер/Индикатор страниц',
    component: 'coral-pager',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

export const Example = {
    name: 'Индикатор страниц',
    ...controlsFor('coral-pager'),
    render: renderComponent,
    play: async ({ canvasElement, userEvent, args }) => {
        if (args.scale !== 'discrete') return;
        const pager = canvasElement.querySelector('coral-pager');
        await pager.updateComplete;
        const [first, second] = pager.shadowRoot.querySelectorAll('[part~="dot"]');
        await userEvent.click(second);
        await expect(second).toHaveAttribute('aria-current', 'true');
        await userEvent.click(first);
        await expect(first).toHaveAttribute('aria-current', 'true');
    },
};
