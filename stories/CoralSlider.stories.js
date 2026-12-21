import '../src/coral/lib/components/CoralSlider/CoralSlider.ts';
import { controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-slider',
    title: 'Слайдер/Слайдер',
    component: 'coral-slider',
};

export const Example = {
    name: 'Слайдер',
    ...controlsFor('coral-slider'),
    render: renderComponent,
};
