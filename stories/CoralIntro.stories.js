import { builderParameters, checkActions, renderActions, exampleGroup } from './builder.js';
import { typographyArgs } from './typography.js';
import '../src/coral/lib/components/CoralIntro/CoralIntro.ts';
import { expect } from 'storybook/test';
import { componentDocs, controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-intro',
    title: 'Карточки и контент/Текст и заголовок',
    component: 'coral-intro',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

function prepareIntro(intro, args) {
    const button = intro.querySelector('button');
    if (!button || !URL.canParse(args.actionUrl) || new URL(args.actionUrl).protocol !== 'https:') return;
    const link = intro.ownerDocument.createElement('a');
    link.href = args.actionUrl;
    link.textContent = args.actionLabel;
    button.replaceWith(link);
}

export const Example = {
    name: 'Текст и заголовок',
    ...controlsFor('coral-intro', {
        titleText: 'Отели на любой вкус',
        description: 'Семейный отдых, активные выходные или спокойное путешествие вдвоём — найдите свой вариант.',
        actionLabel: '', actionUrl: '',
    }),
    render: (args, context) => renderComponent(args, context, prepareIntro),
    play: async ({ canvasElement, canvas, args, globals }) => {
        args = typographyArgs(args, globals);
        const intro = canvasElement.querySelector('coral-intro');
        await intro.updateComplete;
        for (const [slot, text] of [['heading', args.titleText], ['body', args.description], ['actions', args.actionLabel]]) {
            const element = intro.querySelector(`[slot="${slot}"]`);
            if (text) {
                await expect(element).toBeVisible();
                await expect(element.textContent).toBe(text);
            } else await expect(element).toBeNull();
        }
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
};

export const Description = {
    tags: ['!dev'],
    ...Example,
    name: 'Заголовок и описание',
    args: { ...Example.args, description: 'Сравните семейные отели у моря и небольшие гостиницы в горах.' },
};

export const WithAction = {
    tags: ['!dev'],
    ...Example,
    name: 'Текст и заголовок с кнопкой',
    args: { ...Description.args, actionLabel: 'Посмотреть отели' },
};

export const Builder = {
    name: 'Конструктор',
    parameters: builderParameters,
    args: {
        heading: Example.args.titleText, body: { answer: Example.args.description },
        actions: 'none', group: exampleGroup, wrapSection: true,
        button: { actionLabel: 'Посмотреть отели', disabled: false, action: 'a', actionUrl: '/hotels/' },
    },
    render: renderActions,
    play: checkActions,
};

export const WithGroup = {
    ...Builder,
    tags: ['!dev'],
    name: 'Описание со списком и группой кнопок',
    args: { ...Builder.args, actions: 'group', body: { answer: 'Завтрак\nТрансфер', lists: ['ul', 'ul'] } },
    play: async context => {
        await checkActions(context);
        await expect(context.canvasElement.querySelectorAll('[slot="body"] li')).toHaveLength(2);
        await expect(context.canvasElement.querySelector('coral-button-group')).toHaveAttribute('slot', 'actions');
    },
};
