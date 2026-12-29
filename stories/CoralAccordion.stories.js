import '../src/coral/lib/components/CoralAccordion/CoralAccordion.ts';
import { markupOptions, normalizeItems, renderAnswer } from '../.storybook/accordion.js';
import { expect, waitFor } from 'storybook/test';
import { componentDocs, controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-accordion',
    title: 'Аккордеон и подсказки/Аккордеон',
    component: 'coral-accordion',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

const questions = [
    ['Когда лучше бронировать отдых?', 'Бронируйте заранее, чтобы выбрать подходящий отель и удобные даты вылета.'],
    ['Как выбрать номер для семьи?', 'Укажите возраст детей в поиске и сравните варианты размещения в описании номера.'],
    ['Где посмотреть, что входит в тур?', 'В карточке тура проверьте тип питания, условия перелёта и наличие трансфера.'],
];

function accordion(count, defaults = {}) {
    const fields = {};
    const labels = { icon: 'Имя иконки', secondOpen: 'Второй ответ открыт', open: count > 1 ? 'Первый ответ открыт' : 'Ответ открыт' };
    questions.slice(0, count).forEach(([question, answer], i) => {
        fields['question' + i] = question;
        fields['answer' + i] = answer;
        labels['question' + i] = 'Вопрос ' + (i + 1);
        labels['answer' + i] = 'Ответ ' + (i + 1);
    });
    const controls = controlsFor('coral-accordion', { ...fields, ...defaults }, labels);
    if (count === 1) {
        controls.parameters.controls.exclude = ['mode', controls.argTypes.mode.name, 'name', controls.argTypes.name.name];
    } else {
        controls.argTypes.name.if = { arg: 'mode', eq: 'single' };
        if (controls.argTypes.secondOpen) controls.argTypes.secondOpen.if = { arg: 'mode', eq: 'multi' };
    }
    return {
        ...controls,
        render: (args, context) => renderComponent(args, context, first => {
            if (count > 1) {
                first.setAttribute('mode', args.mode);
                if (args.mode === 'single' && !args.name.trim()) first.setAttribute('name', 'booking');
            }
            for (let i = 0; i < count; i++) {
                const item = i ? first.cloneNode(true) : first;
                item.querySelector('[slot="summary"]').textContent = args['question' + i].trim() || questions[i][0];
                item.querySelector('p').textContent = args['answer' + i];
                if (i) {
                    item.toggleAttribute('open', i === 1 && args.mode === 'multi' && args.secondOpen === true);
                    first.parentNode.append('\n', item);
                }
            }
            if (args.icon) {
                const icon = first.ownerDocument.createElement('coral-icon');
                icon.slot = 'icon';
                icon.setAttribute('icon', args.icon);
                icon.setAttribute('icon-size', '24px');
                icon.setAttribute('symbol-size', '16px');
                first.append('    ', icon, '\n');
            }
        }),
    };
}

const original = {
    name: 'Аккордеон',
    ...accordion(1),
    play: async ({ canvasElement, userEvent, args }) => {
        const items = [...canvasElement.querySelectorAll('coral-accordion')];
        await Promise.all(items.map(item => item.updateComplete));
        const summaries = items.map(item => item.shadowRoot.querySelector('summary'));
        const check = async (index, open) => {
            await waitFor(() => {
                expect(summaries[index].parentElement.open).toBe(open);
                expect(items[index].open).toBe(open);
                if (open) expect(items[index].querySelector('p')).toBeVisible();
            });
        };
        await check(0, args.open);
        if (args.icon) await expect(items[0].querySelector('[slot="icon"]')).toHaveAttribute('icon', args.icon);
        await userEvent.click(summaries[0]);
        await check(0, !args.open);
        summaries[0].focus();
        await userEvent.keyboard('{Enter}');
        await check(0, args.open);
        if (items.length > 1) {
            const secondOpen = args.mode === 'multi' && !!args.secondOpen;
            await check(1, secondOpen);
            if (secondOpen) await userEvent.click(summaries[1]);
            if (!args.open) await userEvent.click(summaries[0]);
            await userEvent.click(summaries[1]);
            await check(1, true);
            await check(0, args.mode === 'multi');
            if (!secondOpen) await userEvent.click(summaries[1]);
            if (items[0].open !== args.open) await userEvent.click(summaries[0]);
            await check(0, args.open);
            await check(1, secondOpen);
        }
        for (const summary of summaries) summary.blur();
    },
};

export const Example = {
    name: 'Аккордеон',
    ...accordion(1),
    play: async ({ canvasElement, args }) => {
        const item = canvasElement.querySelector('coral-accordion');
        await item.updateComplete;
        await expect(item.shadowRoot.querySelector('details').open).toBe(args.open);
    },
};

const builder = controlsFor('coral-accordion', { items: '', icon: '' }, {
    items: 'Вопросы', icon: 'Имя иконки',
});
delete builder.args.open;
builder.argTypes.open = { table: { disable: true } };
builder.argTypes.items.control = 'object';
builder.argTypes.name.if = { arg: 'mode', eq: 'single' };

export const Builder = {
    ...builder,
    parameters: { controls: { disable: true }, coralBuilder: true },
    name: 'Конструктор',
    args: {
        ...builder.args, ...markupOptions({}), name: 'booking',
        items: questions.map(([question, answer]) => ({ question, answer, open: false })),
    },
    render: (args, context) => renderComponent(args, context, first => {
        const parent = first.parentNode;
        first.remove();
        first.setAttribute('mode', args.mode);
        if (args.mode === 'single') first.setAttribute('name', args.name?.trim() || 'booking');
        else first.removeAttribute('name');
        if (args.icon) {
            const icon = first.ownerDocument.createElement('coral-icon');
            icon.slot = 'icon';
            icon.setAttribute('icon', args.icon);
            icon.setAttribute('icon-size', '24px');
            icon.setAttribute('symbol-size', '16px');
            first.append('    ', icon, '\n');
        }
        const { questionTag, answerTag, wrapSection, gap } = markupOptions(args);
        const doc = first.ownerDocument;
        const group = doc.createElement('div');
        group.className = 'coral-flex-col coral-gap-' + gap;
        if (wrapSection) {
            const section = doc.createElement('section');
            section.className = 'corallium coral-text-base';
            section.append('\n    ', group, '\n');
            parent.append(section);
        } else parent.append(group);

        const indent = wrapSection ? '    ' : '';
        const pad = '\n' + indent + '    ';
        normalizeItems(args.items, args.mode).forEach(row => {
            const { question, open } = row;
            const item = first.cloneNode(true);
            const summary = doc.createElement(questionTag);
            summary.slot = 'summary';
            summary.className = 'coral-heading-20';
            summary.textContent = question;
            const answer = doc.createElement(row.lists ? 'div' : answerTag);
            answer.className = 'coral-text-base';
            renderAnswer(answer, row);
            const icon = item.querySelector('[slot="icon"]');
            item.replaceChildren(pad + '    ', summary, pad + '    ', answer);
            if (icon) item.append(pad + '    ', icon);
            item.append(pad);
            item.toggleAttribute('open', open);
            group.append(pad, item);
        });
        group.append('\n' + indent);
    }),
    play: async ({ canvasElement, args }) => {
        const items = [...canvasElement.querySelectorAll('coral-accordion')];
        const expected = normalizeItems(args.items, args.mode);
        await expect(items).toHaveLength(expected.length);
        if (!items.length) return;
        const { questionTag, answerTag, wrapSection, gap } = markupOptions(args);
        const group = items[0].parentElement;
        await expect(group).toHaveClass('coral-flex-col', 'coral-gap-' + gap);
        await expect(group.parentElement.matches('section.corallium.coral-text-base')).toBe(wrapSection);
        for (const [index, item] of items.entries()) {
            await item.updateComplete;
            await expect(item.querySelector('[slot="summary"]').localName).toBe(questionTag);
            await expect(item.querySelector('.coral-text-base').localName).toBe(expected[index].lists ? 'div' : answerTag);
            await expect(item.shadowRoot.querySelector('details').open).toBe(expected[index].open);
        }
    },
};

export const LinkedAnswer = {
    ...Builder,
    tags: ['!dev'],
    name: 'Ссылка в ответе',
    parameters: builder.parameters,
    args: { ...Builder.args, items: [{
        question: questions[1][0], answer: questions[1][1], open: true,
        links: [{ start: questions[1][1].indexOf('описании'), end: questions[1][1].length,
            href: '/rooms/', newTab: true }],
    }] },
    play: async ({ canvas }) => {
        const link = await canvas.findByRole('link', { name: /описании\s+номера/ });
        await expect(link).toBeVisible();
        await expect(link).toHaveAttribute('href', '/rooms/');
        await expect(link).toHaveAttribute('target', '_blank');
        await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    },
};

export const FormattedAnswer = {
    ...LinkedAnswer,
    tags: ['!dev'],
    name: 'Форматирование ответа',
    args: { ...LinkedAnswer.args, items: [{
        ...LinkedAnswer.args.items[0],
        bold: [{ start: 0, end: 7 }],
        italic: [{ start: questions[1][1].indexOf('описании'), end: questions[1][1].length }],
    }] },
    play: async ({ canvas }) => {
        const link = await canvas.findByRole('link');
        await expect(link.querySelector('em')).toBeVisible();
        await expect(canvas.getByText('Укажите', { selector: 'strong' })).toBeVisible();
    },
};

export const Open = {
    tags: ['!dev'],
    ...original,
    name: 'Открытый ответ',
    args: { ...original.args, open: true },
};

const group = accordion(3);
const multiple = accordion(3, { secondOpen: true });

export const Single = {
    tags: ['!dev'],
    ...original,
    name: 'Только один ответ',
    ...group,
    args: { ...group.args, name: 'booking', mode: 'single', open: true },
};

export const Multi = {
    tags: ['!dev'],
    ...original,
    name: 'Несколько ответов',
    ...multiple,
    args: { ...multiple.args, open: true },
};

export const CustomIcon = {
    tags: ['!dev'],
    ...original,
    name: 'Своя иконка',
    ...accordion(1, { icon: 'ui--downarrow--regular' }),
};

const documents = 'Документы\nПаспорт\nСтраховка\nПорядок оформления\nЗаполните анкету\nОплатите тур\nПравила\nКонтакты';
function documentLink(text, href) {
    const start = documents.indexOf(text);
    return { start, end: start + text.length, href };
}

export const MixedLists = {
    ...LinkedAnswer,
    name: 'Документы и порядок оформления',
    args: { ...Builder.args, items: [{
        question: 'Как оформить тур?', open: true,
        answer: documents,
        lists: ['', 'ul', 'ul', '', 'ol', 'ol', 'plain', 'plain'],
        bold: [{ start: 10, end: 17 }],
        links: [
            documentLink('Паспорт', '/passport/'),
            documentLink('Правила', '/rules/'),
            documentLink('Контакты', '/contacts/'),
        ],
    }] },
    play: async context => {
        await Builder.play(context);
        const body = context.canvasElement.querySelector('coral-accordion .coral-text-base');
        await expect([...body.children].map(node => node.localName)).toEqual(['p', 'ul', 'p', 'ol', 'ul']);
        await expect(body.querySelectorAll('li')).toHaveLength(6);
        await expect(body.querySelector('li a strong')).toHaveTextContent('Паспорт');
        await expect(body.lastElementChild.style.listStyleType).toBe('none');
        await expect(body.lastElementChild.querySelectorAll('li > a')).toHaveLength(2);
        await expect(body.lastElementChild.querySelector('a')).toHaveAttribute('href', '/rules/');
        await expect(body.querySelector('ol')).toBeVisible();
    },
};
