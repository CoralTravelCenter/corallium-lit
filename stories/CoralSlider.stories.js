import '../src/coral/lib/components/CoralSlider/CoralSlider.ts';
import { componentDocs, controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-slider',
    title: 'Слайдер/Слайдер',
    component: 'coral-slider',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

export const Example = {
    name: 'Слайдер',
    ...controlsFor('coral-slider'),
    render: renderComponent,
};
