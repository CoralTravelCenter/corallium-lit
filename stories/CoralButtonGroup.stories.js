import '../src/coral/lib/components/CoralButtonGroup/CoralButtonGroup.ts';
import { controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-button-group',
    title: 'Кнопки/Группа кнопок',
    component: 'coral-button-group',
};

export const Example = {
    name: 'Группа кнопок',
    ...controlsFor('coral-button-group'),
    render: renderComponent,
};
