import { html, render } from 'lit';
import { useArgs } from 'storybook/preview-api';
import { examples } from './examples.js';
import { contracts } from './contracts.js';

export function source(text) {
    async function copy(event) {
        const button = event.currentTarget;
        try {
            await navigator.clipboard.writeText(text);
            button.textContent = 'Скопировано';
        } catch {
            const range = document.createRange();
            range.selectNodeContents(button.closest('.source').querySelector('code'));
            getSelection().removeAllRanges();
            getSelection().addRange(range);
            button.textContent = 'Текст выделен';
        }
        setTimeout(() => { button.textContent = 'Скопировать'; }, 1800);
    }
    return html`<section class="source"><header>HTML
        <button class="copy" aria-live="polite" @click=${copy}>Скопировать</button>
    </header><pre><code>${text}</code></pre></section>`;
}

function setupPager(pager) {
    let current = 0;
    function select(index) {
        current = Math.max(0, Math.min(4, index));
        pager.itemsState = Array.from({ length: 5 }, (_, i) => Number(i === current));
        pager.scrollState = { visibleFraction: 0.2, shiftFraction: current / 5 };
    }
    pager.addEventListener('step', e => select(current + (e.detail[0] === 'next' ? 1 : -1)));
    pager.addEventListener('select', e => select(e.detail[0]));
    select(0);
}

function setupPopup(popup) {
    popup.parentElement.querySelector('[data-open-popup="story-travel-popup"]').onclick = () => popup.show();
}

function propertyTable(tag, argTypes) {
    // Значения до подключения к DOM не зависят от настроек примера и родителя.
    const defaults = document.createElement(tag);
    const rows = [];
    for (const [name, options] of customElements.get(tag).elementProperties) {
        if (options.state || typeof name !== 'string') continue;
        const attribute = options.attribute === false ? null
            : typeof options.attribute === 'string' ? options.attribute : name.toLowerCase();
        const info = argTypes[name] ?? argTypes[attribute];
        const type = info?.table.type?.summary ?? info?.type?.name;
        // Адаптивный размер разворачивается в тысячи комбинаций.
        const values = info?.type?.name === 'enum' && info.type.value.length <= 12
            ? info.type.value : [];
        rows.push(html`<tr>
            <th scope="row"><code>${name}</code></th>
            <td data-label="Атрибут"><code>${attribute ?? '—'}</code></td>
            <td data-label="Тип"><code>${type ?? '—'}</code></td>
            <td data-label="По умолчанию"><code>${JSON.stringify(defaults[name]) ?? '—'}</code></td>
            <td>${info?.description}
                ${values.length ? html`<div class="values">${values.map(value => html`<code>${value}</code>`)}</div>` : ''}
            </td>
        </tr>`);
    }
    return rows.length ? html`<h2>Свойства и атрибуты</h2>
        <table class="properties" aria-label="Свойства и атрибуты">
            <thead><tr><th>Свойство</th><th>Атрибут</th><th>Тип</th><th>По умолчанию</th><th>Описание</th></tr></thead>
            <tbody>${rows}</tbody>
        </table>` : html`<p>У компонента нет настраиваемых свойств Lit.</p>`;
}

function reference(tag, argTypes) {
    const [slots, parts, behavior] = contracts[tag];
    const members = category => Object.values(argTypes)
        .filter(info => info.table?.category === category);
    const methods = members('methods').map(info => info.name + info.table.type.summary);
    const events = members('events').map(info => info.name);
    // Вручную дополняем динамические имена и подсказки для содержимого слотов.
    const allParts = new Set([...parts.split(', ').filter(Boolean),
        ...members('css shadow parts').map(info => info.name)]);
    const allSlots = slots ? [slots] : [];
    for (const { name } of members('slots')) {
        if (name === 'default') {
            if (!slots) allSlots.push('Без имени');
        } else if (!slots.split(/[, ]+/).includes(name)) allSlots.push(name);
    }
    const rows = [
        ['Методы', methods.join(', ')], ['События', events.join(', ')],
        ['Слоты', allSlots.join(', ')], ['Части для CSS', [...allParts].join(', ')],
        ['Поведение', behavior],
    ];
    return html`${propertyTable(tag, argTypes)}
        <h2>Как использовать</h2>
        <dl>${rows.filter(([, value]) => value).map(([label, value]) => html`
            <div><dt>${label}</dt><dd>${value}</dd></div>`)}</dl>`;
}

// Показываем только параметры, которыми управляет конкретный пример.
// Имена полей совпадают с HTML-атрибутами, без дублей в camelCase.
function fieldsFor(tag) {
    const { controls } = examples[tag];
    if (!customElements.get(tag).elementProperties.has('theme')) return controls;
    return { ...controls, theme: ['inherit', 'dark', 'light', 'system'] };
}

export function controlsFor(tag) {
    const args = {};
    const argTypes = {};
    for (const [key, spec] of Object.entries(fieldsFor(tag))) {
        const select = Array.isArray(spec);
        args[key] = select ? spec[0] : spec;
        // Controls фильтрует строки по имени. Например, у слайдера и атрибут, и CSS Part называются nav.
        argTypes[key + '-part'] = { table: { disable: true } };
        argTypes[key] = select
            ? { control: 'select', options: spec }
            : { control: typeof spec === 'boolean' ? 'boolean' : 'text' };
    }
    const include = Object.keys(args);
    const controls = include.length ? { include } : { disable: true };
    return { args, argTypes, parameters: { controls } };
}

export function renderComponent(args, { component: tag, loaded }) {
    const [, updateArgs, resetArgs] = useArgs();
    const example = examples[tag];
    const page = document.createElement('main');
    page.className = 'guide';
    const template = document.createElement('template');
    template.innerHTML = example.html;
    const elements = template.content.querySelectorAll(tag);
    const demo = document.createElement('section');
    demo.className = 'demo';
    const fields = Object.entries(fieldsFor(tag)).map(([key, spec]) => {
        const select = Array.isArray(spec);
        const checkbox = typeof spec === 'boolean';
        const value = select && !spec.includes(args[key]) ? spec[0] : args[key] ?? spec;
        // Общие настройки аккордеона относятся ко всей группе. Открываем только первый пункт.
        const targets = tag === 'coral-accordion' && key !== 'open' ? elements : [elements[0]];
        for (const element of targets) {
            if (checkbox) element.toggleAttribute(key, value === true);
            else if ((value === '' && key !== 'alt') || (key === 'theme' && value === 'inherit')) element.removeAttribute(key);
            else element.setAttribute(key, value);
        }
        function change({ target }) {
            updateArgs({ [key]: checkbox ? target.checked : target.value });
        }
        return html`<label><code>${key}</code>${select
            ? html`<select @change=${change}>${spec.map(option => html`<option value=${option}
                ?selected=${value === option}>${option || 'Без значения'}</option>`)}</select>`
            : html`<input type=${checkbox ? 'checkbox' : 'text'} .checked=${value === true} .value=${String(value)} @change=${change}>`}
        </label>`;
    });
    let code = template.innerHTML;
    demo.append(template.content);
    const setup = { 'coral-pager': setupPager, 'coral-popup': setupPopup }[tag];
    if (setup) {
        code += `\n<script type="module">\n    await customElements.whenDefined('${tag}');\n    (${setup})(document.querySelector('${tag}'));\n</script>`;
        setup(demo.querySelector(tag));
    }
    render(html`<small>${example.group} / ${tag}</small>
        <h1>${example.title}</h1><p>${example.description}</p>
        ${demo}
        ${fields.length ? html`<div class="fields">${fields}
            <button type="button" class="reset" @click=${() => resetArgs()}>Сбросить</button>
        </div>` : ''}
        ${source(code)}${reference(tag, loaded.docs.argTypes)}`, page);
    return page;
}
