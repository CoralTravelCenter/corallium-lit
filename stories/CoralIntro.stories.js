import '../src/coral/lib/components/CoralIntro/CoralIntro.ts';
import { expect } from 'storybook/test';
import { componentDocs, controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-intro',
    title: 'Карточки и контент/Вступление',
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
    name: 'Вступление',
    ...controlsFor('coral-intro', {
        titleText: 'Отели на любой вкус', description: '', actionLabel: '', actionUrl: '',
    }),
    render: (args, context) => renderComponent(args, context, prepareIntro),
    play: async ({ canvasElement, canvas, args }) => {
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
    ...Example,
    name: 'Заголовок и описание',
    args: { ...Example.args, description: 'Сравните семейные отели у моря и небольшие гостиницы в горах.' },
};

export const WithAction = {
    ...Example,
    name: 'Вступление с кнопкой',
    args: { ...Description.args, actionLabel: 'Посмотреть отели' },
};
