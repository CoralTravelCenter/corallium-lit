import '../src/coral/lib/components/CoralBenefit/CoralBenefit.ts';
import { controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-benefit',
    title: 'Иконки и метки/Преимущество',
    component: 'coral-benefit',
};

export const Example = {
    name: 'Преимущество',
    ...controlsFor('coral-benefit'),
    render: renderComponent,
};
