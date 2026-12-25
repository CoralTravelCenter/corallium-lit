import '../src/coral/lib/components/CoralPopup/CoralPopup.ts';
import { expect, waitFor } from 'storybook/test';
import { componentDocs, controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-popup',
    title: 'Всплывающие элементы/Всплывающее окно',
    component: 'coral-popup',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

export const Example = {
    name: 'Всплывающее окно',
    ...controlsFor('coral-popup'),
    render: renderComponent,
    play: async ({ canvas, canvasElement, userEvent }) => {
        const popup = canvasElement.querySelector('coral-popup');
        await userEvent.click(canvas.getByRole('button', { name: 'Посмотреть предложение' }));
        await popup.updateComplete;
        const dialog = popup.shadowRoot.querySelector('dialog');
        await expect(dialog).toHaveAttribute('open');
        await userEvent.click(dialog.querySelector('[part="popup-close"]'));
        await waitFor(() => expect(dialog.open).toBe(false));
    },
};
