import '../src/coral/lib/components/CoralTabs/CoralTabs.ts';
import { controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-tabs',
    title: 'Навигация/Вкладки',
    component: 'coral-tabs',
};

export const Example = {
    name: 'Вкладки',
    ...controlsFor('coral-tabs'),
    render: renderComponent,
};
