import '../src/coral/lib/components/CoralButton/CoralButton.ts';
import { controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-button',
    title: 'Кнопки/Кнопка',
    component: 'coral-button',
};

export const Example = {
    name: 'Кнопка',
    ...controlsFor('coral-button'),
    render: renderComponent,
};
