import '../src/coral/lib/components/CoralTabs/CoralTab.ts';
import { renderComponent } from './component.js';

export default {
    id: 'coral-tab',
    title: 'Навигация/Панель вкладки',
    component: 'coral-tab',
    // Сохраняем манифест панели. Документация и пример находятся у coral-tabs.
    tags: ['!dev', '!test'],
};

export const Example = {
    name: 'Панель вкладки',
    render: renderComponent,
};
