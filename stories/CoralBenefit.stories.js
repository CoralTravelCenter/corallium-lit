import '../src/coral/lib/components/CoralBenefit/CoralBenefit.ts';
import { componentDocs, controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-benefit',
    title: 'Иконки и метки/Преимущество',
    component: 'coral-benefit',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

export const Example = {
    name: 'Преимущество',
    ...controlsFor('coral-benefit'),
    render: renderComponent,
};
