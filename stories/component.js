import { html, render } from 'lit';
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

function reference(tag) {
    const [slots, parts, behavior] = contracts[tag];
    const attributes = [];
    const properties = [];
    for (const [name, options] of customElements.get(tag).elementProperties) {
        if (options.state || typeof name !== 'string') continue;
        if (options.attribute === false) {
            properties.push(name);
            continue;
        }
        const attr = typeof options.attribute === 'string' ? options.attribute : name.toLowerCase();
        attributes.push(attr === name ? attr : `${attr} → ${name}`);
    }
    const rows = [
        ['Атрибуты и свойства', attributes.join(', ')],
        ['Свойства JavaScript', properties.join(', ')],
        ['Слоты', slots], ['Части для CSS', parts], ['Поведение', behavior],
    ];
    return html`<h2>Как использовать</h2>
        <dl>${rows.filter(([, value]) => value).map(([label, value]) => html`
            <div><dt>${label}</dt><dd>${value}</dd></div>`)}</dl>`;
}

export function component(tag, selectedIcon) {
    const example = examples[tag];
    const page = document.createElement('main');
    page.className = 'guide';
    const template = document.createElement('template');
    // Разметка берётся только из локальных примеров. Значения полей задаём через DOM.
    template.innerHTML = example.html;
    const element = template.content.querySelector(tag);
    const demo = document.createElement('section');
    demo.className = 'demo';
    const snippet = document.createElement('div');
    const setup = { 'coral-pager': setupPager, 'coral-popup': setupPopup }[tag];
    function refresh() {
        let code = template.innerHTML;
        if (setup) {
            code += `\n<script type="module">\n    await customElements.whenDefined('${tag}');\n    (${setup})(document.querySelector('${tag}'));\n</script>`;
        }
        render(source(code), snippet);
        demo.replaceChildren(template.content.cloneNode(true));
        setup?.(demo.querySelector(tag));
    }
    function field([key, value]) {
        if (key === 'icon' && selectedIcon) value = [selectedIcon, ...value.filter(id => id !== selectedIcon)];
        const select = Array.isArray(value);
        const checkbox = typeof value === 'boolean';
        function set(next) {
            if (checkbox) element.toggleAttribute(key, next);
            else if (next === '') element.removeAttribute(key);
            else element.setAttribute(key, next);
        }
        set(select ? value[0] : value);
        function update(event) {
            set(checkbox ? event.target.checked : event.target.value);
            refresh();
        }
        return html`<label><code>${key}</code>${select
            ? html`<select @change=${update}>${value.map(item => html`<option value=${item}>${item || 'Без значения'}</option>`)}</select>`
            : html`<input type=${checkbox ? 'checkbox' : 'text'} .checked=${value === true} .value=${String(value)} @change=${update}>`}
        </label>`;
    }
    render(html`<small>${example.group} / ${tag}</small>
        <h1>${example.title}</h1><p>${example.description}</p>
        ${demo}<div class="fields">${Object.entries(example.controls).map(field)}</div>
        ${snippet}${reference(tag)}`, page);
    refresh();
    return page;
}
