import '../src/coral/lib/components/CoralFeature/CoralFeature.ts';
import { controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-feature',
    title: 'Иконки и метки/Характеристика',
    component: 'coral-feature',
};

export const Example = {
    name: 'Характеристика',
    ...controlsFor('coral-feature'),
    render: renderComponent,
};
