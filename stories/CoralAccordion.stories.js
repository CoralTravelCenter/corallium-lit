import '../src/coral/lib/components/CoralAccordion/CoralAccordion.ts';
import { expect } from 'storybook/test';
import { componentDocs, controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-accordion',
    title: 'Аккордеон и подсказки/Аккордеон',
    component: 'coral-accordion',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

export const Example = {
    name: 'Аккордеон',
    ...controlsFor('coral-accordion'),
    render: renderComponent,
    play: async ({ canvasElement, userEvent }) => {
        const items = canvasElement.querySelectorAll('coral-accordion');
        await expect(items).toHaveLength(1);
        const accordion = items[0];
        await accordion.updateComplete;
        const summary = accordion.shadowRoot.querySelector('summary');
        const details = summary.parentElement;
        const open = details.open;
        await userEvent.click(summary);
        await expect(details.open).toBe(!open);
        await userEvent.click(summary);
        await expect(details.open).toBe(open);
    },
};
