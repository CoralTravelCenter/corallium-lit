import '../src/coral/lib/components/CoralNavButton/CoralNavButton.ts';
import { componentDocs, controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-nav-button',
    title: 'Кнопки/Кнопка навигации',
    component: 'coral-nav-button',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

export const Example = {
    name: 'Кнопка навигации',
    ...controlsFor('coral-nav-button'),
    render: renderComponent,
};
