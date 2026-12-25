import '../src/coral/lib/components/CoralFeature/CoralFeature.ts';
import { componentDocs, controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-feature',
    title: 'Иконки и метки/Характеристика',
    component: 'coral-feature',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

export const Example = {
    name: 'Характеристика',
    ...controlsFor('coral-feature'),
    render: renderComponent,
};
