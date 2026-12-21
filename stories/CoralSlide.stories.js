import '../src/coral/lib/components/CoralSlide/CoralSlide.ts';
import { controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-slide',
    title: 'Слайдер/Слайд',
    component: 'coral-slide',
};

export const Example = {
    name: 'Слайд',
    ...controlsFor('coral-slide'),
    render: renderComponent,
};
