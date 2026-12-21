import '../src/coral/lib/components/CoralIcon/CoralIcon.ts';
import { controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-icon',
    title: 'Иконки и метки/Иконка',
    component: 'coral-icon',
};

export const Example = {
    name: 'Иконка',
    ...controlsFor('coral-icon'),
    render: renderComponent,
};
