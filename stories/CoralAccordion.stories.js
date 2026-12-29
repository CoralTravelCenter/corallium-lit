import '../src/coral/lib/components/CoralAccordion/CoralAccordion.ts';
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

export const Example = {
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
        if (args.faq) {
            await waitFor(() => {
                const scripts = canvasElement.ownerDocument.head.querySelectorAll('script[type="application/ld+json"]');
                const faq = [...scripts].map(script => JSON.parse(script.textContent)).find(data => data['@type'] === 'FAQPage');
                const expected = items.map(item => [
                    item.querySelector('[slot="summary"]').textContent, item.querySelector('p').textContent,
                ].map(text => text.trim().replace(/\s+/g, ' '))).filter(([, answer]) => answer);
                const entries = faq?.mainEntity ?? [];
                expect(entries.map(q => [q.name, q.acceptedAnswer.text])).toEqual(expected);
            });
        }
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

export const Open = {
    tags: ['!dev'],
    ...Example,
    name: 'Открытый ответ',
    args: { ...Example.args, open: true },
};

const group = accordion(3);
const multiple = accordion(3, { secondOpen: true });

export const Single = {
    ...Example,
    name: 'Только один ответ',
    ...group,
    args: { ...group.args, name: 'booking', mode: 'single', open: true },
};

export const Multi = {
    ...Example,
    name: 'Несколько ответов',
    ...multiple,
    args: { ...multiple.args, open: true },
};

export const Faq = {
    tags: ['!dev'],
    ...Example,
    name: 'Частые вопросы',
    ...group,
    args: { ...group.args, faq: true },
};

export const CustomIcon = {
    tags: ['!dev'],
    ...Example,
    name: 'Своя иконка',
    ...accordion(1, { icon: 'ui--downarrow--regular' }),
};
