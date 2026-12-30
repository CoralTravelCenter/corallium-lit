import '../src/coral/lib/components/CoralContact/CoralContactGeneric.ts';
import { builderParameters, checkBuilder, renderGenericContact } from './builder.js';
import { expect } from 'storybook/test';
import { componentDocs, controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-contact-generic',
    title: 'Контакты/Контакты Coral',
    component: 'coral-contact-generic',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

export const Example = {
    name: 'Контакты Coral',
    ...controlsFor('coral-contact-generic'),
    render: renderComponent,
    play: async ({ canvasElement, canvas }) => {
        const block = canvasElement.querySelector('coral-contact-generic');
        await block.updateComplete;
        const contacts = block.shadowRoot.querySelectorAll('coral-contact');
        await expect(contacts).toHaveLength(2);
        for (const contact of contacts) {
            const phone = contact.querySelector('[slot="action-link"]');
            const button = contact.querySelector('[slot="action-button"] a');
            const href = 'tel:' + phone.textContent.replace(/[^+\d]/g, '');
            await expect(phone).toBeVisible();
            await expect(phone).toHaveAttribute('href', href);
            await expect(button).toBeVisible();
            await expect(button).toHaveAttribute('href', href);
            await expect(button).toHaveAccessibleName(/Позвонить/);
        }
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
};

export const Builder = {
    name: 'Конструктор',
    parameters: builderParameters,
    args: { wrapSection: true },
    render: renderGenericContact,
    play: async context => {
        await checkBuilder(context);
        await Example.play(context);
    },
};
