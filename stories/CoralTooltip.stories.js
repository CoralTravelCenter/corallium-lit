import '../src/coral/lib/components/CoralTooltip/CoralTooltip.ts';
import { controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-tooltip',
    title: 'Аккордеон и подсказки/Подсказка',
    component: 'coral-tooltip',
};

export const Example = {
    name: 'Подсказка',
    ...controlsFor('coral-tooltip'),
    render: renderComponent,
};
