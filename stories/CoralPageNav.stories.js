import '../src/coral/lib/components/CoralPageNav/CoralPageNav.ts';
import { controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-page-nav',
    title: 'Навигация/Навигация по странице',
    component: 'coral-page-nav',
};

export const Example = {
    name: 'Навигация по странице',
    ...controlsFor('coral-page-nav'),
    render: renderComponent,
};
