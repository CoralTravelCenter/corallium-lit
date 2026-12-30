import { builderParameters, checkActions, renderActions, exampleGroup } from './builder.js';
import '../src/coral/lib/components/CoralButtonGroup/CoralButtonGroup.ts';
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
    play: async ({ canvas, args }) => {
        const action = canvas.getByRole('button', { name: 'Выбрать тур' });
        const group = action.closest('coral-button-group');
        const buttons = group.querySelectorAll('coral-button');
        await group.updateComplete;
        for (const button of buttons) {
            await button.updateComplete;
            await expect(button.querySelector('button')).toBeVisible();
            await expect(button.trait || 'vivid').toBe(button.primary ? args['primary-trait'] : args.trait);
        }
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
};

export const EqualActions = {
    ...Example,
    name: 'Равнозначные действия',
    parameters: {
        controls: { ...Example.parameters.controls, exclude: ['primary-trait', 'Оформление основной кнопки'] },
        exampleHtml: `<coral-button-group>
    <coral-button><button type="button">Выбрать тур</button></coral-button>
    <coral-button><button type="button">Выбрать отель</button></coral-button>
</coral-button-group>`,
    },
};

export const WithIcons = {
    tags: ['!dev'],
    ...Example,
    name: 'Кнопки с иконками',
    parameters: {
        ...Example.parameters,
        exampleHtml: `<coral-button-group>
    <coral-button primary icon-suffix="ui--rightarrow--regular"><button type="button">Выбрать тур</button></coral-button>
    <coral-button icon-prefix="ui--map--solid"><button type="button">На карте</button></coral-button>
</coral-button-group>`,
    },
};

export const ResponsiveSize = {
    tags: ['!dev'],
    ...Example,
    name: 'Адаптивный размер',
    args: { ...Example.args, size: 'small / medium / large' },
};

export const TraitPriority = {
    tags: ['!dev'],
    ...Example,
    name: 'Приоритет оформления группы',
    args: { ...Example.args, 'primary-trait': '' },
    argTypes: {
        ...Example.argTypes,
        'primary-trait': {
            ...Example.argTypes['primary-trait'],
            options: ['', ...Example.argTypes['primary-trait'].options],
            control: { type: 'select', labels: { '': 'Без атрибута (vivid)' } },
        },
    },
    parameters: {
        ...Example.parameters,
        exampleHtml: `<coral-button-group>
    <coral-button primary trait="inline"><button type="button">Забронировать</button></coral-button>
    <coral-button trait="pale"><button type="button">Изменить даты</button></coral-button>
</coral-button-group>`,
    },
    play: async ({ canvas, args }) => {
        const action = canvas.getByRole('button', { name: 'Забронировать' });
        const button = action.closest('coral-button');
        const group = button.closest('coral-button-group');
        const other = canvas.getByRole('button', { name: 'Изменить даты' }).closest('coral-button');
        await Promise.all([button.updateComplete, other.updateComplete]);
        await expect(action).toBeVisible();
        await expect(canvas.getByText('Скопировать')).toBeVisible();
        await expect(other).toHaveAttribute('trait', args.trait);
        if (args['primary-trait']) {
            await expect(button).toHaveAttribute('trait', args['primary-trait']);
            return;
        }
        await expect(button).not.toHaveAttribute('trait');

        group.setAttribute('primary-trait', 'pale');
        await group.updateComplete;
        await button.updateComplete;
        await expect(button).toHaveAttribute('trait', 'pale');
        button.primary = false;
        await button.updateComplete;
        await expect(button).toHaveAttribute('trait', args.trait);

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

export const Builder = {
    name: 'Конструктор',
    parameters: builderParameters,
    args: exampleGroup,
    render: renderActions,
    play: checkActions,
};

export const Overrides = {
    ...Builder,
    tags: ['!dev'],
    name: 'Индивидуальный размер и форма',
    args: {
        ...exampleGroup, shape: 'rounded', size: 'small / medium / large',
        items: [exampleGroup.items[0], { ...exampleGroup.items[1], ownShape: true, ownSize: true }],
    },
};
