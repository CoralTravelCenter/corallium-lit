import '../src/coral/lib/components/CoralPopup/CoralPopup.ts';
import { controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-popup',
    title: 'Всплывающие элементы/Всплывающее окно',
    component: 'coral-popup',
};

export const Example = {
    name: 'Всплывающее окно',
    ...controlsFor('coral-popup'),
    render: renderComponent,
};
