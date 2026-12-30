import { html } from 'lit';
import { expect, waitFor } from 'storybook/test';
import { navigationArgs, navigationError } from '../.storybook/builder/navigation.js';
import { renderComponent } from './component.js';
import {
    builderParameters, renderAccordion, renderActions, renderButton, renderCard,
    renderGenericContact, renderIcon, renderTag, renderVisual, sizedPreview,
} from './builder.js';

const renderers = {
    button: renderButton, 'button-group': renderActions, intro: renderActions, timer: renderActions,
    feature: renderCard, benefit: renderCard, tag: renderTag, icon: renderIcon, accordion: renderAccordion,
    'contact-generic': renderGenericContact, image: renderVisual, pictorial: renderVisual, 'main-banner': renderVisual,
};

function fillNavigation(nav, args, tabs) {
    const doc = nav.ownerDocument;
    const root = nav.parentNode;
    root.replaceChildren();
    const parent = args.wrapSection ? doc.createElement('section') : root;
    if (args.wrapSection) {
        parent.className = 'corallium coral-text-base';
        root.append(parent);
    }
    const pad = args.wrapSection ? '\n    ' : '\n';
    if (args.wrapSection) parent.append(pad);
    parent.append(nav);
    nav.replaceChildren();
    for (const item of args.items) {
        const button = doc.createElement('coral-button');
        const action = doc.createElement(tabs ? 'button' : 'a');
        if (tabs) {
            button.slot = 'tabs';
            button.toggleAttribute('disabled', item.disabled);
            action.type = 'button';
        } else action.setAttribute('href', '#' + item.anchor);
        action.textContent = item.name.trim();
        for (const attr of ['shape', 'size']) button.setAttribute(attr, args[attr]);
        for (const attr of ['icon-prefix', 'icon-suffix']) {
            if (item[attr]) button.setAttribute(attr, item[attr]);
        }
        button.append(action);
        nav.append(pad + '    ', button);
    }
    nav.append(pad);
    const groupNames = new Set();
    if (tabs || args.sections) {
        for (const item of args.items) {
            const panel = doc.createElement(tabs ? 'coral-tab' : 'section');
            if (!tabs) panel.id = item.anchor;
            const indent = tabs ? pad + '    ' : pad;
            for (const { kind, args } of item.blocks) {
                const fragment = renderers[kind](args, { component: 'coral-' + kind, fragment: true, parameters: {} });
                // Группы single взаимодействуют во всём документе, включая соседние панели.
                const accordions = fragment.querySelectorAll('coral-accordion[mode="single"]');
                if (accordions.length) {
                    const base = accordions[0].getAttribute('name');
                    let name = base;
                    for (let n = 2; groupNames.has(name); n++) name = base + '-' + n;
                    groupNames.add(name);
                    for (const accordion of accordions) accordion.setAttribute('name', name);
                }
                const whitespace = doc.createTreeWalker(fragment, NodeFilter.SHOW_TEXT);
                while (whitespace.nextNode()) {
                    const node = whitespace.currentNode;
                    if (!node.data.trim()) node.data = node.data.replaceAll('\n', indent + '    ');
                }
                panel.append(indent + '    ', fragment);
            }
            if (item.blocks.length) panel.append(indent);
            if (tabs) nav.append('    ', panel, pad);
            else parent.append(pad, panel);
        }
    }
    if (args.wrapSection) parent.append('\n');
}

// Выполняется после сохранения HTML, пока содержимое template ещё не подключено.
function previewNavigation(root, args, tabs) {
    if (tabs) {
        const index = args.items.findIndex(item => item.uid === args.editing);
        if (index < 0) return;
        const nav = root.querySelector('coral-tabs');
        nav.children[index].removeAttribute('disabled');
        requestAnimationFrame(async () => {
            if (!nav.isConnected) return;
            await nav.updateComplete;
            nav.select(index);
        });
        return;
    }
    const nav = root.querySelector('coral-page-nav');
    const sections = [...nav.parentNode.children].slice(1);
    const prefix = 'preview-' + crypto.randomUUID() + '-';
    args.items.forEach((item, index) => {
        const section = sections[index] ?? root.ownerDocument.createElement('section');
        if (!args.sections) {
            const heading = root.ownerDocument.createElement('h2');
            heading.textContent = item.name;
            section.append(heading);
            nav.parentNode.append(section);
        }
        section.id = prefix + index;
        section.style.minHeight = '50vh';
        section.style.paddingBlock = '28px';
        nav.children[index].firstElementChild.setAttribute('href', '#' + section.id);
    });
}

function renderNavigation(args, context) {
    const tabs = context.component === 'coral-tabs';
    const error = navigationError(args, tabs);
    if (error) return html`<main class="guide component-guide"><p role="status">${error}</p></main>`;
    return sizedPreview(renderComponent({ label: args.label.trim() }, {
        ...context, preview: root => previewNavigation(root, args, tabs),
    }, nav => fillNavigation(nav, args, tabs)));
}

async function checkNavigation({ canvasElement, args, component, userEvent }) {
    const tabs = component === 'coral-tabs';
    const code = canvasElement.querySelector('.source code')?.textContent;
    if (navigationError(args, tabs)) {
        await expect(code).toBeUndefined();
        await expect(canvasElement.querySelector('[role=status]')).toBeVisible();
        return;
    }
    const nav = canvasElement.querySelector(component);
    await nav.updateComplete;
    const template = document.createElement('template');
    template.innerHTML = code;
    const exported = template.content.querySelector(component);
    await expect(exported.querySelectorAll(':scope > coral-button')).toHaveLength(args.items.length);
    await expect(exported.querySelector('[aria-selected]')).toBeNull();
    if (tabs) {
        const actions = [...nav.querySelectorAll(':scope > coral-button > button')];
        const panels = [...nav.querySelectorAll(':scope > coral-tab')];
        const selected = args.items.findIndex(item => item.uid === args.editing);
        const first = selected < 0 ? args.items.findIndex(item => !item.disabled) : selected;
        await waitFor(() => expect(actions[first]).toHaveAttribute('aria-selected', 'true'));
        const last = args.items.findLastIndex(item => !item.disabled);
        await userEvent.click(actions[last]);
        await waitFor(() => expect(panels[last]).not.toHaveAttribute('hidden'));
        await userEvent.click(actions[first]);
        await expect(panels[first]).not.toHaveAttribute('hidden');
        for (const [i, item] of args.items.entries()) {
            await expect(exported.children[i].hasAttribute('disabled')).toBe(item.disabled);
        }
    } else {
        for (const [i, item] of args.items.entries()) {
            await expect(exported.children[i].firstElementChild.getAttribute('href')).toBe('#' + item.anchor);
            await expect(Boolean(template.content.getElementById(item.anchor))).toBe(args.sections);
            const id = nav.children[i].firstElementChild.hash.slice(1);
            await expect(nav.ownerDocument.getElementById(id)).toBeTruthy();
        }
    }
}

export function navigationBuilder(tabs) {
    return {
        parameters: builderParameters, args: navigationArgs(tabs),
        render: renderNavigation, play: checkNavigation,
    };
}
