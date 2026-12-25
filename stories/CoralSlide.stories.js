import '../src/coral/lib/components/CoralSlide/CoralSlide.ts';
import { renderComponent } from './component.js';

export default {
    id: 'coral-slide',
    title: 'Слайдер/Слайд',
    component: 'coral-slide',
    // Сохраняем манифест слайда. Пример находится у coral-slider.
    tags: ['!dev', '!test'],
};

export const Example = {
    name: 'Слайд',
    render: renderComponent,
};
