import { typographyArgs } from './typography.js';
import '../src/coral/lib/components/CoralTooltip/CoralTooltip.ts';
import { expect, waitFor } from 'storybook/test';
import { componentDocs, controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-tooltip',
    title: 'Аккордеон и подсказки/Подсказка',
    component: 'coral-tooltip',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

function tooltip(buttons, text, defaults = {}) {
    const fields = { text };
    const labels = { text: 'Текст подсказки' };
    buttons.forEach(([title], i) => {
        fields['title' + i] = title;
        labels['title' + i] = buttons.length === 1 ? 'Текст кнопки' : 'Кнопка ' + (i + 1);
    });
    const controls = controlsFor('coral-tooltip', fields, labels);
    Object.assign(controls.args, defaults);
    controls.argTypes['copy-label'].if = { arg: 'copy-value' };
    controls.parameters.controls.exclude = ['label', controls.argTypes.label.name];
    if (buttons.length > 1) {
        controls.parameters.controls.exclude.push('placement', controls.argTypes.placement.name, 'panel-label', controls.argTypes['panel-label'].name);
    }
    return {
        ...controls,
        render: (args, context) => renderComponent(args, context, first => {
            buttons.forEach(([title, placement], i) => {
                const item = i ? first.cloneNode(true) : first;
                const name = args['title' + i].trim() || title;
                item.querySelector('button').textContent = name;
                if (placement) {
                    item.setAttribute('placement', placement);
                    item.setAttribute('panel-label', name);
                }
                const body = item.querySelector('p');
                body.textContent = args.text;
                if (args['copy-value']) {
                    const value = item.ownerDocument.createElement('strong');
                    value.textContent = args['copy-value'];
                    body.append(' ', value);
                }
                if (i) first.parentNode.append('\n', item);
            });
        }),
    };
}

export const Example = {
    name: 'Подсказка',
    ...tooltip([['Условия предложения']], 'Стоимость зависит от даты вылета, категории номера и выбранного питания.'),
    play: async ({ canvasElement, userEvent, args, globals }) => {
        args = typographyArgs(args, globals);
        for (const item of canvasElement.querySelectorAll('coral-tooltip')) {
            await item.updateComplete;
            const trigger = item.querySelector('button');
            const panel = item.shadowRoot.querySelector('[role="dialog"]');
            trigger.focus();
            await userEvent.keyboard('{Enter}');
            await waitFor(() => {
                expect(panel).toBeVisible();
                expect(trigger).toHaveAttribute('aria-expanded', 'true');
            });
            await expect(item.querySelector('p')).toHaveTextContent(args.text.replaceAll('\u00a0', ' '));
            const [side, align] = item.placement.split('-');
            const vertical = side === 'top' || side === 'bottom';
            const actual = panel.dataset.side;
            await expect(vertical ? ['top', 'bottom'] : ['left', 'right']).toContain(actual);
            if (align) {
                const edge = vertical ? (align === 'start' ? 'left' : 'right') : (align === 'start' ? 'top' : 'bottom');
                await waitFor(() => expect(Math.abs(panel.getBoundingClientRect()[edge] - trigger.getBoundingClientRect()[edge])).toBeLessThan(2));
            }
            if (args['copy-value']) {
                await expect(item.querySelector('strong').textContent).toBe(item.copyValue);
                await expect(panel.querySelector('button')).toHaveAccessibleName(item.copyLabel);
            }
            await userEvent.keyboard('{Escape}');
            await waitFor(() => expect(trigger).toHaveAttribute('aria-expanded', 'false'));
            await expect(trigger).toHaveFocus();
            trigger.blur();
        }
    },
};

export const Placement = {
    tags: ['!dev'],
    ...Example,
    name: 'Расположение',
    ...tooltip([['Справа', 'right'], ['Сверху', 'top'], ['Снизу', 'bottom'], ['Слева', 'left']],
        'Трансфер до отеля входит в стоимость тура.'),
};

export const Alignment = {
    tags: ['!dev'],
    ...Example,
    name: 'Выравнивание',
    ...tooltip([['По началу', 'bottom-start'], ['По концу', 'bottom-end']],
        'Время вылета указано по местному времени аэропорта.'),
};

export const PromoCode = {
    ...Example,
    name: 'Копирование промокода',
    ...tooltip([['Показать промокод']], 'Промокод для бронирования', {
        placement: 'bottom', 'panel-label': 'Промокод', 'copy-value': 'SEA2026', 'copy-label': 'Скопировать промокод',
    }),
};
