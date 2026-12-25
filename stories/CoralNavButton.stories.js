import '../src/coral/lib/components/CoralNavButton/CoralNavButton.ts';
import { expect } from 'storybook/test';
import { componentDocs, controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-nav-button',
    title: 'Кнопки/Кнопка навигации',
    component: 'coral-nav-button',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

const labels = { right: 'Следующий элемент', left: 'Предыдущий элемент', up: 'Вверх', down: 'Вниз' };

export const Example = {
    name: 'Кнопка навигации',
    ...controlsFor('coral-nav-button'),
    render: renderComponent,
    play: async ({ canvasElement, canvas, args }) => {
        const host = canvasElement.querySelector('coral-nav-button');
        await host.updateComplete;
        const button = host.shadowRoot.querySelector('button');
        await expect(button).toBeVisible();
        await expect(button).toHaveAccessibleName(args.label || labels[args.preset]);
        await expect(button.disabled).toBe(args.disabled);
        await expect(button.querySelector('coral-icon')).toHaveAttribute('icon', args.icon || `ui--chevron${args.preset}--solid`);
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
};

export const Left = { ...Example, name: 'Влево', args: { ...Example.args, preset: 'left' } };
export const Up = { ...Example, name: 'Вверх', args: { ...Example.args, preset: 'up' } };
export const Down = { ...Example, name: 'Вниз', args: { ...Example.args, preset: 'down' } };

export const Disabled = {
    ...Example,
    name: 'Отключённая кнопка',
    args: { ...Example.args, disabled: true },
};

export const CustomIcon = {
    ...Example,
    name: 'Своя иконка и подпись',
    args: { ...Example.args, icon: 'ui--rightarrow--regular', label: 'Следующий отель' },
};

export const Pair = {
    ...Example,
    name: 'Предыдущий и следующий отель',
    parameters: {
        controls: { include: ['shape', 'Форма', 'disabled', 'Отключена', 'theme', 'Тема'] },
        exampleHtml: `<div style="display: flex; gap: 12px">
    <coral-nav-button preset="left" label="Предыдущий отель"></coral-nav-button>
    <coral-nav-button preset="right" label="Следующий отель"></coral-nav-button>
</div>`,
    },
    play: async ({ canvasElement, args }) => {
        const hosts = canvasElement.querySelectorAll('coral-nav-button');
        await expect(hosts).toHaveLength(2);
        const [left, right] = Array.from(hosts, host => host.getBoundingClientRect());
        await expect(left.top).toBe(right.top);
        await expect(left.right).toBeLessThan(right.left);
        for (const [index, host] of hosts.entries()) {
            await host.updateComplete;
            const button = host.shadowRoot.querySelector('button');
            await expect(button).toBeVisible();
            await expect(button).toHaveAccessibleName(index === 0 ? 'Предыдущий отель' : 'Следующий отель');
            await expect(button.disabled).toBe(args.disabled);
        }
    },
};
