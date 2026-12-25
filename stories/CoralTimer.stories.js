import '../src/coral/lib/components/CoralTimer/CoralTimer.ts';
import { componentDocs, controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-timer',
    title: 'Таймер/Обратный отсчёт',
    component: 'coral-timer',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

export const Example = {
    name: 'Обратный отсчёт',
    ...controlsFor('coral-timer'),
    render: renderComponent,
};
