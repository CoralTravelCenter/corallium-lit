import '../src/coral/lib/components/CoralTooltip/CoralTooltip.ts';
import { componentDocs, controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-tooltip',
    title: 'Аккордеон и подсказки/Подсказка',
    component: 'coral-tooltip',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

export const Example = {
    name: 'Подсказка',
    ...controlsFor('coral-tooltip'),
    render: renderComponent,
};
