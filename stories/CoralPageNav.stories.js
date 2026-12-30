import { navigationBuilder } from './navigationBuilder.js';
import '../src/coral/lib/components/CoralPageNav/CoralPageNav.ts';
import { expect, waitFor } from 'storybook/test';
import { hotelSections, pageNavHtml } from './examples.js';
import { componentDocs, navigationStory } from './component.js';

export default {
    id: 'coral-page-nav',
    title: 'Навигация/Навигация по странице',
    component: 'coral-page-nav',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

const hotel = [
    ['Номера', 'Для двоих подойдёт стандарт с балконом. Для семьи есть двухкомнатные номера с отдельной гостиной.', 'rooms'],
    ['Питание', 'Завтрак подают на террасе с 7 до 11 утра. На ужин можно заказать блюда на гриле.', 'dining'],
    hotelSections[1],
    ['Развлечения', 'Днём у бассейна проходят занятия по аквааэробике, а вечером в амфитеатре выступают музыканты.', 'activities'],
];

function navigation(items) {
    return navigationStory('coral-page-nav', items, pageNavHtml(items));
}

export const Example = {
    name: 'Навигация по странице',
    ...navigation(hotelSections),
    play: async ({ canvas, userEvent }) => {
        const links = await canvas.findAllByRole('link');
        const nav = links[0].closest('coral-page-nav');
        const doc = nav.ownerDocument;
        const view = doc.defaultView;
        const url = view.location.href;
        const sections = links.map(link => doc.getElementById(link.hash.slice(1)));
        for (const [index, section] of sections.entries()) {
            await expect(section.querySelector('h2').textContent).toBe(links[index].textContent);
        }
        try {
            await waitFor(() => expect(doc.documentElement.style.scrollPaddingTop).not.toBe(''));
            await userEvent.click(links.at(-1));
            await waitFor(() => {
                expect(links.at(-1)).toHaveAttribute('aria-current', 'location');
                expect(view.getComputedStyle(nav).position).toBe('fixed');
                expect(links.at(-1).getBoundingClientRect().right).toBeLessThanOrEqual(nav.getBoundingClientRect().right + 1);
                const heading = sections.at(-1).querySelector('h2').getBoundingClientRect();
                expect(heading.top).toBeGreaterThanOrEqual(nav.getBoundingClientRect().bottom);
                expect(heading.bottom).toBeLessThanOrEqual(view.innerHeight);
            });
            sections[0].scrollIntoView({ behavior: 'instant' });
            await waitFor(() => {
                expect(links[0]).toHaveAttribute('aria-current', 'location');
                expect(links[0].getBoundingClientRect().left).toBeGreaterThanOrEqual(nav.getBoundingClientRect().left - 1);
            });
            await expect(links.at(-1)).not.toHaveAttribute('aria-current');
        } finally {
            view.history.replaceState(view.history.state, '', url);
            view.scrollTo({ top: 0, behavior: 'instant' });
        }
    },
};

export const Hotel = {
    tags: ['!dev'],
    ...Example,
    name: 'Страница отеля',
    ...navigation(hotel),
};

export const Many = {
    ...Example,
    name: 'Много разделов',
    ...navigation([
        hotelSections[0],
        ...hotel,
        ['Детский клуб', 'Для детей от четырёх лет проводят квесты и творческие занятия.', 'kids'],
        ['Спорт и фитнес', 'Гостям доступны теннисные корты и тренажёрный зал с видом на море.', 'sports'],
        ['Спа-центр', 'Запишитесь на массаж на стойке спа-центра у крытого бассейна.', 'spa'],
        ['Как добраться', 'Дорога от аэропорта на групповом трансфере занимает около часа.', 'transfer'],
        ['Условия проживания', 'Заселение с 14 часов, выезд до полудня. Багаж можно оставить на стойке регистрации.', 'check-in'],
        ['Контакты отеля', 'Стойка регистрации в главном корпусе работает круглосуточно.', 'contacts'],
    ]),
};

export const Builder = { ...navigationBuilder(false), name: 'Конструктор' };

export const MenuOnly = {
    ...Builder, tags: ['!dev'], name: 'Только навигация',
    args: { ...Builder.args, sections: false },
};

export const DuplicateAnchor = {
    ...Builder, tags: ['!dev'], name: 'Повторяющийся якорь',
    args: { ...Builder.args, items: Builder.args.items.map(row => ({ ...row, anchor: 'rooms', manual: true })) },
};

export const EmptyList = {
    ...Builder, tags: ['!dev'], name: 'Нет разделов',
    args: { ...Builder.args, items: [] },
};
