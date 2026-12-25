import '../src/coral/lib/components/CoralAside/CoralAside.ts';
import { componentDocs, controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-aside',
    title: 'Всплывающие элементы/Боковая панель',
    component: 'coral-aside',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

export const Example = {
    name: 'Боковая панель',
    ...controlsFor('coral-aside'),
    render: renderComponent,
};
