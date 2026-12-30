import { html, nothing } from 'lit';
import { useArgs, useEffect } from 'storybook/preview-api';
import { createElement } from 'react';
import { Story } from '@storybook/addon-docs/blocks';
import { examples } from './examples.js';
import { contracts } from './contracts.js';
import { applyTypography } from './typography.js';

export const componentDocs = { page: () => createElement(Story) };

export function source(text, content = text) {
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
    </header><pre><code>${content}</code></pre></section>`;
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

function setupSlider(slider) {
    const buttons = slider.previousElementSibling;
    buttons.querySelector('[data-prev]').onclick = () => slider.prev();
    buttons.querySelector('[data-next]').onclick = () => slider.next();
    const jump = buttons.querySelector('[data-select]');
    jump.onclick = () => slider.select(Number(jump.dataset.select));
}

function setupGuardedPopup(popup) {
    const notice = popup.parentElement.querySelector(popup.getAttribute('guard-selectors'));
    notice.querySelector('button').onclick = () => notice.remove();
    popup.parentElement.querySelector(`[data-open-popup="${popup.id}"]`).onclick = () => popup.show();
}

function setupPopup(popup) {
    popup.parentElement.querySelector(`[data-open-popup="${popup.id}"]`).onclick = () => popup.show();
}

function setupBubble(bubble) {
    const details = bubble.getRootNode().querySelector('#story-travel-details');
    bubble.addEventListener('click', () => { details.hidden = !details.hidden; });
}

// Значения Lit до подключения к DOM дополняем визуальными значениями из CSS.
function properties(tag) {
    const instance = document.createElement(tag);
    const fields = [];
    for (const [name, options] of customElements.get(tag).elementProperties) {
        if (options.state || typeof name !== 'string') continue;
        const attribute = options.attribute === false ? null
            : typeof options.attribute === 'string' ? options.attribute : name.toLowerCase();
        const value = instance[name] ?? examples[tag].defaults?.[attribute];
        fields.push({ name, attribute, value });
    }
    return fields;
}

const buttonSize = 'Размер кнопки. Для разных ширин блока укажите до пяти значений через «/», начиная с узкого экрана.';
const widthRule = 'В единицах ch (ширина цифры 0). Ноль снимает ограничение.';
const propertyDescriptions = {
    'coral-button': { size: buttonSize },
    'coral-button-group': { size: buttonSize },
    'coral-main-banner': {
        variant: 'В стандартном баннере текст расположен поверх фото. В nlp фото находится под текстом, а при ширине блока от 864 пикселей — справа.',
        'line-weight': 'Насыщенность заголовка на всех экранах.',
        'line-width': 'Максимальная ширина заголовка. ' + widthRule,
        'preface-width': 'Максимальная ширина надзаголовка в стандартном баннере. ' + widthRule,
        'subline-width': 'Максимальная ширина пояснения. ' + widthRule,
    },
    'coral-image': {
        'geotag-place': 'Положение названия места. Сначала укажите вертикаль, затем горизонталь. start — верх или левый край, end — низ или правый край.',
        'features-place': 'Положение характеристик. Выберите другой угол, чтобы они не перекрывали название места.',
    },
    'coral-feature': { variant: 'Вариант plain убирает подложку под иконкой и текстом.' },
    'coral-pictorial': { trait: 'Вариант plain размещает текст рядом с фото или под ним, vivid — поверх фото.' },
    'coral-collection': {
        layout: 'Число колонок и режим ширины. В сетке strict задаёт равные доли, auto учитывает содержимое.',
        overflow: 'В режиме wrap карточки переносятся на новую строку. В scroll их можно прокручивать по горизонтали.',
    },
    'coral-slider': {
        layout: 'Число видимых слайдов. Дробное значение оставляет видимой часть следующей карточки.',
        nav: 'Показывает стрелки, если все карточки не помещаются в блок.',
    },
    'coral-popup': {
        'auto-show': 'Задержка в миллисекундах. Окно с уникальным id автоматически открывается один раз за сеанс.',
        'guard-selectors': 'Автопоказ начнётся после удаления указанных элементов со страницы. Задайте их CSS-селекторы.',
    },
    'coral-timer': { timer: 'Дата без времени означает конец дня по местному времени посетителя. Для единого срока укажите время и часовой пояс.' },
};

function propertyTable(tag, argTypes, heading) {
    const rows = properties(tag).map(({ name, attribute, value }) => {
        const info = argTypes[attribute] ?? argTypes[name];
        const type = info?.type?.name === 'enum' ? 'string' : info?.table?.type?.summary ?? '—';
        const values = attribute === 'line-weight' ? [300, 400, 500, 600, 700, 800]
            : attribute === 'size' && propertyDescriptions[tag]?.size ? ['small', 'medium', 'large']
            : info?.type?.name === 'enum' && info.type.value.length <= 12 ? info.type.value : [];
        const description = propertyDescriptions[tag]?.[attribute] ?? info?.description;
        const display = typeof value === 'string' && value ? value : JSON.stringify(value) ?? '—';
        return html`<tr>
            <th scope="row"><code>${attribute ?? name}</code>
                ${attribute !== name ? html`<small>JS: ${name}</small>` : nothing}</th>
            <td data-label="Тип"><code>${type.replace(' | undefined', '')}</code></td>
            <td data-label="По умолчанию"><code>${display}</code></td>
            <td>${description}
                ${values.length ? html`<div class="values">${values.map(option => html`<code>${option}</code>`)}</div>` : nothing}
            </td>
        </tr>`;
    });
    const responsive = tag === 'coral-main-banner' || tag === 'coral-collection' || tag === 'coral-slider';
    return rows.length ? html`${heading('Свойства и атрибуты')}
        <table class="properties" aria-label="Свойства и атрибуты">
            <thead><tr><th>Атрибут или свойство</th><th>Тип</th><th>По умолчанию</th><th>Описание</th></tr></thead>
            <tbody>${rows}</tbody>
        </table>
        ${responsive ? html`<p class="responsive-note">
            ${tag === 'coral-main-banner' ? 'Для ширины текста' : 'Для layout'} можно указать до пяти значений через «/».
            Они действуют при ширине блока от 0, 608, 864, 1104 и 1368 пикселей соответственно.
            Последнее значение сохраняется на больших экранах.
        </p>` : nothing}` : nothing;
}

function reference(tag, argTypes, nested = false) {
    const heading = title => nested ? html`<h3>${title}</h3>` : html`<h2>${title}</h2>`;
    const members = category => Object.values(argTypes).filter(info => info.table?.category === category);
    const parts = new Set([...contracts[tag], ...members('css shadow parts').map(info => info.name)]);
    const methods = members('methods').map(info => info.name + info.table.type.summary.split(' => ')[0]);
    return html`${propertyTable(tag, argTypes, heading)}
        ${parts.size || methods.length ? html`
            ${heading('Контракт компонента')}
            <dl>
                ${parts.size ? html`<div><dt>CSS Parts</dt><dd>${[...parts].map(part => html`<code>${part}</code>`)}</dd></div>` : nothing}
                ${methods.length ? html`<div><dt>JS Methods</dt><dd>${methods.map(method => html`<code>${method}</code>`)}</dd></div>` : nothing}
            </dl>` : nothing}`;
}

const screenReaderLabels = {
    label: 'Название для скринридера',
    'panel-label': 'Название панели для скринридера',
    'copy-label': 'Название кнопки копирования для скринридера',
};

const commonLabels = {
    ...screenReaderLabels,
    theme: 'Тема', trait: 'Оформление', shape: 'Форма',
    'primary-trait': 'Оформление основной кнопки', size: 'Размер', preset: 'Направление', disabled: 'Отключена',
    icon: 'Иконка', src: 'Адрес изображения', 'icon-size': 'Размер подложки',
    'symbol-size': 'Размер символа', 'back-color': 'Цвет подложки', 'fore-color': 'Цвет символа',
    variant: 'Вариант', layout: 'Компоновка', alt: 'Альтернативный текст', geotag: 'Геометка',
    'geotag-place': 'Положение геометки', 'features-place': 'Положение характеристик',
    'info-fraction': 'Ширина текстового блока', 'auto-height': 'Высота по содержимому', open: 'Ответ открыт',
    mode: 'Режим раскрытия', name: 'Имя группы', placement: 'Положение подсказки',
    'copy-value': 'Текст для копирования',
    gap: 'Расстояние между слайдами', loop: 'Бесконечная прокрутка', align: 'Выравнивание',
    nav: 'Стрелки навигации', 'pager-scale': 'Индикатор',
    scale: 'Вид индикатора', shifters: 'Стрелки', overflow: 'Перенос или прокрутка', 'items-trait': 'Оформление карточек',
    'items-layout': 'Компоновка карточек', 'redirect-to': 'Адрес ссылки', timer: 'Дата и время окончания',
};

const offerLabels = {
    heading: 'Заголовок', description: 'Пояснение', actionLabel: 'Текст кнопки', actionUrl: 'Адрес ссылки (https://)',
};
const componentLabels = {
    'coral-button-group': { trait: 'Оформление обычных кнопок' },
    'coral-icon': { src: 'Адрес SVG-файла', icon: 'Имя из каталога', shape: 'Форма подложки' },
    'coral-image': { feature: 'Характеристика', extraFeature: 'Вторая характеристика' },
    'coral-main-banner': {
        'preface-width': 'Ширина надзаголовка (ch)', 'line-width': 'Ширина заголовка (ch)',
        'line-weight': 'Насыщенность заголовка', 'subline-width': 'Ширина пояснения (ch)',
        lightSrc: 'Фото для светлой темы', darkSrc: 'Фото для тёмной темы',
        wideSrc: 'Фото от 608 px', narrowSrc: 'Фото до 608 px', narrowTone: 'Тон фото до 608 px',
        lightTone: 'Тон фото в светлой теме', darkTone: 'Тон фото в тёмной теме',
        tone: 'Тон фото от 608 px', eyebrow: 'Надзаголовок',
        heading: 'Заголовок', caption: 'Пояснение', location: 'Геометка',
        actionLabel: 'Основная кнопка', secondLabel: 'Вторая кнопка',
    },
    'coral-feature': { variant: 'Оформление', symbol: 'Иконка', description: 'Текст характеристики' },
    'coral-benefit': { variant: 'Оформление', layout: 'Расположение иконки', symbol: 'Иконка', heading: 'Заголовок', description: 'Описание' },
    'coral-slider': { layout: 'Количество видимых слайдов', 'pager-scale': 'Индикатор страниц' },
    'coral-intro': { titleText: 'Заголовок', description: 'Описание', actionLabel: 'Текст кнопки', actionUrl: 'Адрес ссылки (https://)' },
    'coral-pictorial': {
        titleText: 'Заголовок', description: 'Описание', actionLabel: 'Текст кнопки',
        narrowSrc: 'Фото до 608 px', layout: 'Расположение текста',
    },
    'coral-collection': { titleText: 'Заголовок', layout: 'Колонки и ширина карточек' },
    'coral-contact': { phone: 'Телефон', email: 'Электронная почта', details: 'Пояснение', actionLabel: 'Текст кнопки' },
    'coral-contact-list': {
        heading: 'Заголовок', phone: 'Телефон', phoneDetails: 'Пояснение к телефону',
        email: 'Электронная почта', emailDetails: 'Пояснение к почте',
        secondPhone: 'Второй телефон', secondPhoneDetails: 'Пояснение ко второму телефону',
        secondEmail: 'Вторая почта', secondEmailDetails: 'Пояснение ко второй почте',
    },
    'coral-popup': {
        ...offerLabels, variant: 'Тип содержимого', 'close-variant': 'Кнопка закрытия', src: 'Адрес изображения', alt: 'Описание изображения',
        benefits: 'Преимущества (по одному на строку)', attention: 'Примечание', delay: 'Задержка показа', timeout: 'Пауза до нового сеанса', notice: 'Текст уведомления',
    },
    'coral-aside': { ...offerLabels, triggerText: 'Текст боковой кнопки', triggerImage: 'Картинка на кнопке' },
    'coral-bubble': { symbol: 'Символ', text: 'Текст кнопки', message: 'Текст после нажатия' },
    'coral-timer': offerLabels,
};

export function prepareOffer(element, args) {
    for (const [slot, text] of [['headline', args.heading], ['subline', args.description]]) {
        const node = element.querySelector(`[slot="${slot}"]`);
        if (text) node.textContent = text;
        else node.remove();
    }
    const button = element.querySelector('[slot="action"], [slot="link"]');
    if (!args.actionLabel || !URL.canParse(args.actionUrl) || new URL(args.actionUrl).protocol !== 'https:') {
        button.remove();
        return;
    }
    const link = button.querySelector('a');
    link.textContent = args.actionLabel;
    link.href = args.actionUrl;
}

export function prepareContact(contact, { phone, email, details, icon, actionLabel }) {
    const value = (phone ?? email).trim();
    const target = phone !== undefined ? value.replace(/[^+\d]/g, '') : value;
    const href = phone !== undefined ? 'tel:' + target : 'mailto:' + target;
    const symbol = contact.querySelector('[slot="icon"]');
    if (icon) symbol.setAttribute('icon', icon);
    else symbol.remove();
    const link = contact.querySelector('[slot="action-link"]');
    link.textContent = value;
    if (target) link.setAttribute('href', href);
    else link.remove();
    const description = contact.querySelector('[slot="details"]');
    if (details) description.textContent = details;
    else description.remove();
    const button = contact.querySelector('[slot="action-button"]');
    if (!actionLabel || !target) button.remove();
    else {
        const action = button.querySelector('a');
        action.setAttribute('href', href);
        action.textContent = actionLabel;
        action.setAttribute('aria-label', actionLabel + ' ' + value);
    }
}

function templateFor(tag, markup = examples[tag].html) {
    const template = document.createElement('template');
    template.innerHTML = markup;
    return template;
}

function fieldsFor(tag) {
    const { controls } = examples[tag];
    if (!customElements.get(tag).elementProperties.has('theme')) return controls;
    return { ...controls, theme: ['inherit', 'dark', 'light', 'system'] };
}

export function controlsFor(tag, content = {}, extraLabels = {}) {
    const labels = { ...commonLabels, ...componentLabels[tag], ...extraLabels };
    const args = {};
    const argTypes = {};
    const fields = fieldsFor(tag);
    for (const [key, spec] of Object.entries({ ...fields, ...content })) {
        const select = Array.isArray(spec);
        args[key] = select ? spec[0] : spec;
        // Docgen может добавить одноимённый слот или CSS Part в панель Controls.
        argTypes[key + '-slot'] = { table: { disable: true } };
        argTypes[key + '-part'] = { table: { disable: true } };
        const control = select
            ? { control: 'select', options: spec }
            : { control: typeof spec === 'boolean' ? 'boolean' : 'text' };
        const category = Object.hasOwn(fields, key) ? 'Настройки компонента'
            : ['delay', 'timeout', 'secondOpen', 'message'].includes(key) ? 'Настройки примера' : 'Содержимое';
        argTypes[key] = { name: labels[key], table: { category }, ...control };
        if (key === 'actionUrl') argTypes[key].if = { arg: 'actionLabel' };
    }
    // Менеджер отбирает Controls по ключам, таблица — по отображаемым именам.
    const include = Object.keys(args).flatMap(key => [key, labels[key]]);
    const controls = include.length ? { include } : { disable: true };
    return { args, argTypes, parameters: { controls } };
}

// Условие if в Controls принимает один аргумент, а положение общее для двух меток.
export function useFeaturePlacement(visible) {
    const [args, updateArgs] = useArgs();
    useEffect(() => {
        if (args.hasFeatures !== visible) updateArgs({ hasFeatures: visible });
    }, [args.hasFeatures, visible, updateArgs]);
}

export function navigationStory(tag, items, markup) {
    const fields = {};
    const labels = {};
    const tabs = tag === 'coral-tabs';
    items.forEach(([name, text], index) => {
        const n = index + 1;
        fields['name' + n] = name;
        fields['text' + n] = text;
        labels['name' + n] = (tabs ? 'Вкладка ' : 'Раздел ') + n + ' · название';
        labels['text' + n] = (tabs ? 'Вкладка ' : 'Раздел ') + n + ' · текст';
    });
    const controls = controlsFor(tag, fields, labels);
    controls.parameters.exampleHtml = markup;
    return {
        ...controls,
        render: (args, context) => renderComponent(args, context, element => {
            const actions = element.querySelectorAll(tabs ? 'button' : 'a');
            const panels = element.parentNode.querySelectorAll(tabs ? 'coral-tab' : 'section');
            panels.forEach((panel, index) => {
                const name = args['name' + (index + 1)].trim() || items[index][0];
                actions[index].textContent = name;
                if (!tabs) panel.querySelector('h2').textContent = name;
                const text = args['text' + (index + 1)];
                const paragraph = panel.querySelector('p');
                if (text) paragraph.textContent = text;
                else paragraph.remove();
            });
        }),
    };
}

// Подсветка не меняет копируемую строку. В том числе сохраняем текст скрипта и экранирование.
function highlight(code) {
    const parts = [];
    let offset = 0;
    for (const match of code.matchAll(/(<\/?)([\w-]+)((?: [\w-]+="[^"]*")*)>/g)) {
        const [token, start, tag, attributes] = match;
        parts.push(code.slice(offset, match.index), start, html`<span class="tag">${tag}</span>`);
        for (const [, name, value] of attributes.matchAll(/ ([\w-]+)="([^"]*)"/g)) {
            parts.push(html` <span class="attr">${name}</span>="<span class="value">${value}</span>"`);
        }
        parts.push('>');
        offset = match.index + token.length;
    }
    return [...parts, code.slice(offset)];
}

function applyControls(tag, fragment, args) {
    const elements = fragment.querySelectorAll(tag);
    const pair = tag === 'coral-nav-button' && elements.length === 2;
    const cards = tag === 'coral-feature' || tag === 'coral-benefit';
    const defaults = new Map(properties(tag).map(field => [field.attribute, field.value]));
    for (const [key, spec] of Object.entries(fieldsFor(tag))) {
        const value = args[key] ?? (Array.isArray(spec) ? spec[0] : spec);
        if (tag === 'coral-main-banner' && key.endsWith('-width') &&
            !String(value).split('/').some(part => Number.isFinite(Number(part)) && Number(part) > 0)) continue;
        if (key === 'primary-trait' && !fragment.querySelector('coral-button[primary]')) continue;
        if (pair && ['preset', 'label', 'icon'].includes(key)) continue;
        const targets = cards || pair ? elements : [elements[0]];
        for (const element of targets) {
            if (typeof spec === 'boolean') element.toggleAttribute(key, value === true);
            else if (key !== 'alt' && (value === '' || value === defaults.get(key))) element.removeAttribute(key);
            else element.setAttribute(key, value);
        }
    }
    if (cards && elements.length === 1) {
        const card = elements[0];
        if (args.symbol !== undefined) card.querySelector('[slot="icon"]').setAttribute('icon', args.symbol);
        if (args.heading !== undefined) card.querySelector('[slot="headline"]').textContent = args.heading;
        if (args.description !== undefined) card.querySelector('p').textContent = args.description;
    }
    if (['coral-intro', 'coral-pictorial', 'coral-collection'].includes(tag)) {
        const root = elements[0];
        for (const [slot, value] of [['heading', args.titleText], ['body', args.description]]) {
            const node = root.querySelector(`:scope > [slot="${slot}"]`);
            if (node && value !== undefined) {
                if (value) node.textContent = value;
                else node.remove();
            }
        }
        const actions = root.querySelector(':scope > [slot="actions"]');
        if (actions && args.actionLabel !== undefined) {
            if (args.actionLabel) actions.querySelector('button').textContent = args.actionLabel;
            else actions.remove();
        }
    }
    if (tag === 'coral-tag' && args.text !== undefined) elements[0].textContent = args.text;
    if (tag === 'coral-button' && args.action === 'a') {
        const button = elements[0].querySelector('button');
        const link = document.createElement('a');
        link.href = 'https://www.coral.ru/';
        link.append(...button.childNodes);
        button.replaceWith(link);
    }
}

// Навигация живёт столько же, сколько статья в iframe Storybook.
class GuideContents extends HTMLElement {
    connectedCallback() {
        this.frame = requestAnimationFrame(() => {
            const article = this.previousElementSibling;
            const headings = [...article.querySelectorAll(':scope > h1, :scope > h2, :scope > .doc-section > h2')];
            let destination;
            const links = headings.map((heading, index) => {
                heading.id ||= 'guide-' + index;
                const link = document.createElement('a');
                link.href = '#' + heading.id;
                link.textContent = index ? heading.textContent : 'Обзор';
                link.onclick = event => {
                    event.preventDefault();
                    heading.tabIndex = -1;
                    heading.focus({ preventScroll: true });
                    heading.scrollIntoView();
                    // Несколько последних заголовков могут вести к одной позиции.
                    destination = { index, y: window.scrollY };
                    this.sync();
                };
                return link;
            });
            this.replaceChildren('На странице', ...links);
            this.sync = () => {
                const page = document.scrollingElement;
                const end = page.scrollHeight > innerHeight && page.scrollTop + innerHeight >= page.scrollHeight - 2;
                if (destination?.y !== window.scrollY) destination = undefined;
                const current = headings.findLastIndex(h => h.getBoundingClientRect().top <= 72);
                const active = destination?.index ?? (end ? links.length - 1 : Math.max(0, current));
                links.forEach((link, index) => {
                    if (index === active) link.setAttribute('aria-current', 'location');
                    else link.removeAttribute('aria-current');
                });
            };
            this.sync();
            window.addEventListener('scroll', this.sync);
            window.addEventListener('resize', this.sync);
        });
    }

    disconnectedCallback() {
        cancelAnimationFrame(this.frame);
        window.removeEventListener('scroll', this.sync);
        window.removeEventListener('resize', this.sync);
    }
}
if (!customElements.get('guide-contents')) customElements.define('guide-contents', GuideContents);

export function renderComponent(args, { component: tag, loaded, viewMode, parameters, globals, fragment, preview }, prepare) {
    if (fragment) return prepareTemplate(tag, args, parameters.exampleHtml, prepare).content;
    const example = examples[tag];
    if (viewMode === 'docs') {
        return html`<main class="guide component-guide journal">
            <article class="component-docs component-example">
                <div class="doc-meta"><span>${example.group}</span><code>&lt;${tag}&gt;</code></div>
                <h1>${example.title}</h1>
                <p class="doc-lead">${example.description}</p>
                ${tag === 'coral-icon' ? html`<a href="./?path=/story/basics--icons" target="_top">Открыть каталог иконок</a>` : nothing}
                ${renderExample(tag, args, parameters.exampleHtml, prepare, globals.typography)}
                ${reference(tag, loaded.docs.argTypes)}
                ${loaded.nested?.map(({ id, docs }) => html`
                    <section class="doc-section" aria-labelledby=${id}>
                        <code>&lt;${id}&gt;</code>
                        <h2 id=${id}>${examples[id].title}</h2>
                        <p class="doc-lead">${examples[id].description}</p>
                        ${reference(id, docs.argTypes, true)}
                    </section>
                `)}
            </article>
            <guide-contents role="navigation" aria-label="На странице"></guide-contents>
        </main>`;
    }

    return html`<main class="guide component-guide component-example">${renderExample(tag, args, parameters.exampleHtml, prepare, globals.typography, preview)}</main>`;
}

function prepareTemplate(tag, args, markup, prepare) {
    const template = templateFor(tag, markup);
    applyControls(tag, template.content, args);
    prepare?.(template.content.querySelector(tag), args);
    return template;
}

function renderExample(tag, args, markup, prepare, typography, preview) {
    const template = prepareTemplate(tag, args, markup, prepare);
    applyTypography(template.content, typography !== false);
    // Сохраняем разметку до подключения к DOM и отражения свойств Lit.
    let code = template.innerHTML.replaceAll('\u00a0', '&nbsp;');
    const demo = document.createElement('section');
    demo.className = 'demo';
    demo.dataset.component = tag;
    preview?.(template.content);
    // В iframe Storybook base[target=_parent] уводит переход по якорю из редактора.
    if (tag === 'coral-page-nav') {
        for (const link of template.content.querySelectorAll('coral-page-nav > coral-button > a[href^="#"]')) {
            link.target = '_self';
        }
    }
    demo.append(template.content);
    const element = demo.querySelector(tag);
    if (!element && tag === 'coral-accordion') {
        demo.textContent = 'Добавьте вопрос в конструкторе.';
        return demo;
    }
    const setup = {
        'coral-pager': setupPager,
        'coral-slider': element.id === 'story-resorts-api' && setupSlider,
        'coral-popup': element.hasAttribute('guard-selectors') ? setupGuardedPopup : setupPopup,
        'coral-bubble': demo.querySelector('#story-travel-details') && setupBubble,
    }[tag];
    if (setup) {
        const selector = element.id ? '#' + element.id : tag;
        code += `\n<script type="module">\n    await customElements.whenDefined('${tag}');\n    (${setup})(document.querySelector('${selector}'));\n</script>`;
        setup(element);
    }
    // Подсказки относятся только к предпросмотру и не входят в копируемый пример.
    if (tag === 'coral-tooltip' && args['copy-value']) {
        customElements.upgrade(demo);
        const feedback = document.createElement('span');
        feedback.setAttribute('aria-hidden', 'true');
        demo.append(feedback);
        // В библиотеке статус копирования доступен только скринридеру.
        for (const tooltip of demo.querySelectorAll('coral-tooltip')) {
            tooltip.updateComplete.then(() => {
                const status = tooltip.shadowRoot.querySelector('[role="status"]');
                if (!status) return;
                new MutationObserver(() => { feedback.textContent = status.textContent; })
                    .observe(status, { subtree: true, childList: true, characterData: true });
            });
        }
    }
    if (tag === 'coral-timer' && !(Date.parse(args.timer) > Date.now())) {
        demo.append(args.timer ? 'Срок предложения истёк. Таймер скрыт.' : 'Выберите дату и время окончания.');
    }
    if (tag === 'coral-aside') demo.prepend('Нажмите кнопку у левого края окна. При ширине от 1024 px откроется боковая панель, на узком экране — диалог.');
    if (tag === 'coral-popup' && args.delay) {
        const delay = Number(args.delay) / 1000;
        if (element.hasAttribute('guard-selectors')) {
            demo.prepend(`Закройте уведомление. Через ${delay} с появится предложение, если его ещё не показывали автоматически в этом сеансе.`);
        } else if (args.timeout) {
            demo.prepend(`Автопоказ через ${delay} с. Закройте окно, подождите ${Number(args.timeout) / 1000} с без действий и нажмите на фон примера. После задержки окно появится снова.`);
        } else demo.prepend(`Автопоказ через ${delay} с один раз за сеанс. Повторно откройте окно кнопкой.`);
    }
    return html`${demo}${source(code, highlight(code))}`;
}
