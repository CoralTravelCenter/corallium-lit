import { typographyArgs } from './typography.js';
import '../src/coral/lib/components/CoralContactList/CoralContactList.ts';
import { expect } from 'storybook/test';
import { controlsFor, prepareContact, renderComponent } from './component.js';
import { contactList, emailContact, phoneContact } from './examples.js';

export default {
    id: 'coral-contact-list',
    title: 'Контакты/Список контактов',
    component: 'coral-contact-list',
    tags: ['!dev'],
};

const fields = {
    heading: 'Мы на связи',
    phone: phoneContact.phone, phoneDetails: phoneContact.details,
    email: emailContact.email, emailDetails: emailContact.details,
};

function prepareList(list, args) {
    const heading = list.querySelector('[slot="heading"]');
    if (args.heading) heading.textContent = args.heading;
    else heading.remove();
    const [phone, email, hotline, documents] = list.querySelectorAll('coral-contact');
    prepareContact(phone, { ...phoneContact, phone: args.phone, details: args.phoneDetails });
    prepareContact(email, { ...emailContact, email: args.email, details: args.emailDetails });
    if (hotline) prepareContact(hotline, { ...phoneContact, phone: args.secondPhone, details: args.secondPhoneDetails });
    if (documents) prepareContact(documents, { ...emailContact, email: args.secondEmail, details: args.secondEmailDetails });
}

export const Example = {
    name: 'Список контактов',
    ...controlsFor('coral-contact-list', fields),
    render: (args, context) => renderComponent(args, context, prepareList),
    play: async ({ canvasElement, canvas, args, globals }) => {
        args = typographyArgs(args, globals);
        const list = canvasElement.querySelector('coral-contact-list');
        await list.updateComplete;
        const heading = list.querySelector('[slot="heading"]');
        if (args.heading) await expect(heading.textContent).toBe(args.heading);
        else await expect(heading).toBeNull();
        const values = [args.phone, args.email, args.secondPhone, args.secondEmail].filter(value => value !== undefined);
        const contacts = list.querySelectorAll('coral-contact');
        await expect(contacts).toHaveLength(values.length);
        for (const [index, contact] of contacts.entries()) {
            const value = values[index].trim();
            const links = contact.querySelectorAll('a');
            await expect(links).toHaveLength(value ? 2 : 0);
            if (!value) continue;
            await expect(links[0].textContent).toBe(value);
            const href = index % 2 ? 'mailto:' + value : 'tel:' + value.replace(/[^+\d]/g, '');
            for (const link of links) {
                await expect(link).toBeVisible();
                await expect(link).toHaveAttribute('href', href);
            }
        }
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
};

const four = controlsFor('coral-contact-list', {
    ...fields,
    secondPhone: '+7 (495) 258‑67‑08', secondPhoneDetails: 'Горячая линия для туристов 24/7',
    secondEmail: 'doc@example.org', secondEmailDetails: 'Документы для поездки',
});

export const FourServices = {
    tags: ['!dev'],
    ...Example,
    name: 'Четыре службы',
    ...four,
    parameters: { ...four.parameters, exampleHtml: contactList(4) },
};

export const WithoutHeading = {
    tags: ['!dev'],
    ...Example,
    name: 'Без заголовка',
    args: { ...Example.args, heading: '' },
};
