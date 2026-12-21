import '../src/coral/lib/components/CoralAccordion/CoralAccordion.ts';
import { controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-accordion',
    title: 'Аккордеон и подсказки/Аккордеон',
    component: 'coral-accordion',
};

export const Example = {
    name: 'Аккордеон',
    ...controlsFor('coral-accordion'),
    render: renderComponent,
};
