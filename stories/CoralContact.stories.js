import { typographyArgs } from './typography.js';
import '../src/coral/lib/components/CoralContact/CoralContact.ts';
import { expect } from 'storybook/test';
import { controlsFor, prepareContact, renderComponent } from './component.js';
import { emailContact, phoneContact } from './examples.js';

export default {
    id: 'coral-contact',
    title: 'Контакты/Контакт',
    component: 'coral-contact',
    tags: ['!dev'],
};

const icons = {
    'ui--headphone--solid': 'Гарнитура', 'email-envelope-solid': 'Конверт',
    'ui--info--solid': 'Информация', '': 'Без иконки',
};

function contactStory(data) {
    const controls = controlsFor('coral-contact', { ...data, icon: Object.keys(icons) });
    controls.args.icon = data.icon;
    controls.argTypes.icon.control = { type: 'select', labels: icons };
    return {
        ...controls,
        render: (args, context) => renderComponent(args, context, prepareContact),
        play: async ({ canvasElement, canvas, args, globals }) => {
        args = typographyArgs(args, globals);
            const contact = canvasElement.querySelector('coral-contact');
            await contact.updateComplete;
            const value = (args.phone ?? args.email).trim();
            const link = contact.querySelector('[slot="action-link"]');
            const button = contact.querySelector('[slot="action-button"] a');
            if (value) {
                await expect(link).toBeVisible();
                await expect(link.textContent).toBe(value);
                const href = args.email ? 'mailto:' + value : 'tel:' + value.replace(/[^+\d]/g, '');
                await expect(link).toHaveAttribute('href', href);
                if (args.actionLabel) {
                    await expect(button).toBeVisible();
                    await expect(button).toHaveAttribute('href', href);
                    await expect(button.textContent).toBe(args.actionLabel);
                } else await expect(button).toBeNull();
            } else {
                await expect(link).toBeNull();
                await expect(button).toBeNull();
            }
            const icon = contact.querySelector('coral-icon');
            if (args.icon) await expect(icon).toHaveAttribute('icon', args.icon);
            else await expect(icon).toBeNull();
            await expect(contact.querySelector('[slot="details"]')?.textContent ?? '').toBe(args.details);
            await expect(canvas.getByText('Скопировать')).toBeVisible();
        },
    };
}

export const Example = { name: 'Контакт', ...contactStory(phoneContact) };
export const Email = { name: 'Электронная почта', ...contactStory(emailContact) };
export const WithoutIcon = { tags: ['!dev'], name: 'Без иконки', ...contactStory({ ...phoneContact, icon: '' }) };
export const WithoutButton = { tags: ['!dev'], name: 'Без кнопки', ...contactStory({ ...phoneContact, actionLabel: '' }) };
