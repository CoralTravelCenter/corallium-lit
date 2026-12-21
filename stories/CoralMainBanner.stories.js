import '../src/coral/lib/components/CoralMainBanner/CoralMainBanner.ts';
import { controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-main-banner',
    title: 'Изображения и баннеры/Главный баннер',
    component: 'coral-main-banner',
};

export const Example = {
    name: 'Главный баннер',
    ...controlsFor('coral-main-banner'),
    render: renderComponent,
};
