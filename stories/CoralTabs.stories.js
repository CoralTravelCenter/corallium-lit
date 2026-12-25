import '../src/coral/lib/components/CoralTabs/CoralTabs.ts';
import { expect } from 'storybook/test';
import { componentDocs, controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-tabs',
    title: 'Навигация/Вкладки',
    component: 'coral-tabs',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

export const Example = {
    name: 'Вкладки',
    ...controlsFor('coral-tabs'),
    render: renderComponent,
    play: async ({ canvas, userEvent }) => {
        const [sea, mountains] = await canvas.findAllByRole('tab');
        await userEvent.click(mountains);
        await expect(canvas.getByRole('tabpanel')).toHaveTextContent('Пешие маршруты');
        await userEvent.click(sea);
        await expect(canvas.getByRole('tabpanel')).toHaveTextContent('Песчаный пляж');
    },
};
