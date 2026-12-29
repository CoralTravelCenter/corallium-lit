import { typographyArgs } from './typography.js';
import '../src/coral/lib/components/CoralTabs/CoralTabs.ts';
import { expect, waitFor } from 'storybook/test';
import { componentDocs, navigationStory } from './component.js';
import { restTabs, tabsHtml } from './examples.js';

export default {
    id: 'coral-tabs',
    title: 'Навигация/Вкладки',
    component: 'coral-tabs',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

const trips = [...restTabs, ['Экскурсии', 'Прогуляйтесь по старому городу с гидом и загляните на местный рынок.']];

function tabs(items) {
    return navigationStory('coral-tabs', items, tabsHtml(items));
}

export const Example = {
    name: 'Вкладки',
    ...tabs(restTabs),
    play: async ({ canvas, userEvent, args, globals }) => {
        args = typographyArgs(args, globals);
        const actions = await canvas.findAllByRole('tab');
        const available = actions.filter(action => !action.parentElement.hasAttribute('disabled'));
        const first = available[0];
        const last = available.at(-1);
        const list = first.closest('coral-tabs').shadowRoot.querySelector('[role="tablist"]');
        const check = async action => {
            const panel = canvas.getByRole('tabpanel');
            await expect(panel).toBeVisible();
            await expect(panel.id).toBe(action.getAttribute('aria-controls'));
            await expect(action).toHaveAttribute('aria-selected', 'true');
            await expect(panel.textContent).toBe(args['text' + (actions.indexOf(action) + 1)]);
        };
        await check(first);
        await userEvent.click(available[1]);
        await check(available[1]);
        await userEvent.click(first);
        await userEvent.keyboard('{ArrowRight}');
        await expect(available[1]).toHaveFocus();
        await check(available[1]);
        await userEvent.keyboard('{ArrowLeft}');
        await expect(first).toHaveFocus();
        await userEvent.keyboard('{End}');
        await expect(last).toHaveFocus();
        await check(last);
        await waitFor(() => expect(last.getBoundingClientRect().right).toBeLessThanOrEqual(list.getBoundingClientRect().right + 1));
        await userEvent.keyboard('{Home}');
        await check(first);
        await waitFor(() => expect(first.getBoundingClientRect().left).toBeGreaterThanOrEqual(list.getBoundingClientRect().left - 1));
        await expect(first).toHaveFocus();
        first.blur();
    },
};

export const Three = {
    tags: ['!dev'],
    ...Example,
    name: 'Три вкладки',
    ...tabs(trips),
};

export const Disabled = {
    ...Example,
    name: 'Недоступная вкладка',
    ...tabs([trips[0], ['В горах', 'Маршруты откроются после схода снега.', ' disabled'], trips[2]]),
    play: async context => {
        const actions = await context.canvas.findAllByRole('tab');
        await expect(actions[1]).toBeDisabled();
        await Example.play(context);
    },
};

export const Many = {
    ...Example,
    name: 'Много вкладок',
    ...tabs([
        ...trips,
        ['Семейный отдых', 'Пока дети играют в клубе, родители могут отдохнуть у бассейна.'],
        ['Спа и велнес', 'Начните день с йоги, а вечером загляните в хаммам.'],
        ['Гастрономические туры', 'Научитесь готовить местные блюда на мастер-классе у шефа.'],
        ['Морские круизы', 'Посетите несколько островов за одну поездку.'],
        ['Активный отдых', 'Выберите веломаршрут вдоль берега или сплав по реке.'],
        ['Выходные в городе', 'За два дня можно обойти главные музеи и прогуляться по набережной.'],
        ['Зимние каникулы', 'Соберите семью на горнолыжном курорте с учебными склонами.'],
    ]),
};

const icons = ['ui--seawaves--regular', 'ui--map--regular', 'ui--camera--regular'];
export const WithIcons = {
    tags: ['!dev'],
    ...Example,
    name: 'Вкладки с иконками',
    ...tabs(trips.map(([name, text], index) => [name, text, ` icon-prefix="${icons[index]}"`])),
};
