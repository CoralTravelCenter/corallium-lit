import '../src/coral/lib/components/CoralBubble/CoralBubble.ts';
import { controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-bubble',
    title: 'Всплывающие элементы/Плавающая кнопка',
    component: 'coral-bubble',
};

export const Example = {
    name: 'Плавающая кнопка',
    ...controlsFor('coral-bubble'),
    render: renderComponent,
};
