import '../src/coral/lib/components/CoralTimer/CoralTimer.ts';
import { controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-timer',
    title: 'Таймер/Обратный отсчёт',
    component: 'coral-timer',
};

export const Example = {
    name: 'Обратный отсчёт',
    ...controlsFor('coral-timer'),
    render: renderComponent,
};
