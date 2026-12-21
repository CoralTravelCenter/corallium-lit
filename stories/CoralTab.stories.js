import '../src/coral/lib/components/CoralTabs/CoralTab.ts';
import { controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-tab',
    title: 'Навигация/Панель вкладки',
    component: 'coral-tab',
};

export const Example = {
    name: 'Панель вкладки',
    ...controlsFor('coral-tab'),
    render: renderComponent,
};
