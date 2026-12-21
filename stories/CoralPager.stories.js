import '../src/coral/lib/components/CoralPager/CoralPager.ts';
import { controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-pager',
    title: 'Слайдер/Индикатор страниц',
    component: 'coral-pager',
};

export const Example = {
    name: 'Индикатор страниц',
    ...controlsFor('coral-pager'),
    render: renderComponent,
};
