import '../src/coral/lib/components/CoralTag/CoralTag.ts';
import { controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-tag',
    title: 'Иконки и метки/Метка',
    component: 'coral-tag',
};

export const Example = {
    name: 'Метка',
    ...controlsFor('coral-tag'),
    render: renderComponent,
};
