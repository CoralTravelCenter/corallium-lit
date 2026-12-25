import '../src/coral/lib/components/CoralMainBanner/CoralMainBanner.ts';
import { componentDocs, controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-main-banner',
    title: 'Изображения и баннеры/Главный баннер',
    component: 'coral-main-banner',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

export const Example = {
    name: 'Главный баннер',
    ...controlsFor('coral-main-banner'),
    render: renderComponent,
};
