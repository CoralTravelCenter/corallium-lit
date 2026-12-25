import '../src/coral/lib/components/CoralButtonGroup/CoralButtonGroup.ts';
import { html } from 'lit';
import { expect } from 'storybook/test';
import { componentDocs, controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-button-group',
    title: 'Кнопки/Группа кнопок',
    component: 'coral-button-group',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

export const Example = {
    name: 'Группа кнопок',
    ...controlsFor('coral-button-group'),
    render: renderComponent,
};

export const TraitPriority = {
    name: 'Приоритет оформления группы',
    render: () => html`
        <main class="guide component-guide component-example">
            <section class="demo" data-component="coral-button-group">
                <coral-button-group trait="ghost">
                    <coral-button primary trait="inline"><button type="button">Забронировать</button></coral-button>
                    <coral-button trait="pale"><button type="button">Изменить даты</button></coral-button>
                </coral-button-group>
            </section>
        </main>
    `,
    play: async ({ canvas }) => {
        const action = canvas.getByRole('button', { name: 'Забронировать' });
        const button = action.closest('coral-button');
        const group = button.closest('coral-button-group');
        const other = canvas.getByRole('button', { name: 'Изменить даты' }).closest('coral-button');
        await Promise.all([button.updateComplete, other.updateComplete]);
        await expect(action).toBeVisible();
        await expect(other).toHaveAttribute('trait', 'ghost');
        await expect(button).not.toHaveAttribute('trait');

        group.setAttribute('primary-trait', 'pale');
        await group.updateComplete;
        await button.updateComplete;
        await expect(button).toHaveAttribute('trait', 'pale');
        button.primary = false;
        await button.updateComplete;
        await expect(button).toHaveAttribute('trait', 'ghost');

        button.primary = true;
        group.removeAttribute('primary-trait');
        await group.updateComplete;
        await button.updateComplete;
        await expect(button).not.toHaveAttribute('trait');

        const secondGroup = document.createElement('coral-button-group');
        secondGroup.primaryTrait = 'inline';
        group.after(secondGroup);
        secondGroup.append(button);
        await button.updateComplete;
        await expect(button).toHaveAttribute('trait', 'inline');
        group.prepend(button);
        secondGroup.remove();
        await button.updateComplete;
        await expect(button).not.toHaveAttribute('trait');
    },
};
