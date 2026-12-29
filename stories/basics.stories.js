import { html } from 'lit';
import { examples } from './examples.js';
import { ref } from 'lit/directives/ref.js';
import { repeat } from 'lit/directives/repeat.js';
import { useEffect, useRef, useState } from 'storybook/preview-api';
import { expect } from 'storybook/test';
import { iconGroups, searchIcons } from './icon-catalog.js';
import breakpoints from '../src/common/layout-breakpoints.json';
import { source } from './component.js';
import { applyTypography, typographyText, typographyCases } from './typography.js';

export default { id: 'basics', title: 'Основы' };

const themeOptions = {
    inherit: 'Как у родителя',
    light: 'Светлая',
    dark: 'Тёмная',
    system: 'Как на устройстве',
};

function themeCard(theme) {
    return html`<section>
        <h3>${themeOptions[theme]} тема <code>theme="${theme}"</code></h3>
        <coral-pictorial theme=${theme}>
            <coral-image slot="visual-wide" src=${examples['coral-image'].controls.src}
                alt="Курорт Mantera на берегу моря"></coral-image>
            <h4 slot="heading">Mantera Resort & Congress</h4>
            <div slot="body">
                <p class="coral-m-0 coral-mb-12">Отель у моря с видом на горы.</p>
                <div class="coral-flex coral-gap-8">
                    <coral-tag>Завтраки</coral-tag><coral-tag>Пляж рядом</coral-tag>
                </div>
            </div>
            <coral-button slot="actions"><button type="button">Выбрать отель</button></coral-button>
        </coral-pictorial>
    </section>`;
}

export const Colors = {
    name: 'Цвета и темы',
    render: () => {
        const [theme, setTheme] = useState('inherit');
        return html`<main class="guide theme-guide">
            <small>Основы</small>
            <h1>Цвета и темы</h1>
            <p>Обычно атрибут <code>theme</code> можно пропустить. Компонент подстроится под тему ближайшего родительского компонента или страницы.</p>
            <div class="theme-comparison">
                ${themeCard('light')}
                ${themeCard('dark')}
            </div>
            <h2>Как передаётся тема</h2>
            <p>В примерах выше <code>theme</code> задан только у карточки <code>coral-pictorial</code>. Метки и кнопка внутри неё автоматически получают ту же тему. Если задать кнопке свою тему, она изменится независимо от карточки.</p>
            <h2>Выберите тему кнопки</h2>
            <p>Переключите тему страницы на верхней панели Storybook. При <code>inherit</code> кнопка ниже изменится вместе со страницей, а обе карточки сохранят свои цвета.</p>
            <div class="type-tools">
                <fieldset>
                    <legend>Атрибут theme</legend>
                    ${Object.entries(themeOptions).map(([value, label]) => html`<label>
                        <input type="radio" name="theme-value" .checked=${value === theme}
                            @change=${() => setTheme(value)}>
                        <span>${label} · ${value}</span>
                    </label>`)}
                </fieldset>
            </div>
            <div class="demo">
                <coral-button theme=${theme}><button type="button">Забронировать</button></coral-button>
            </div>
            ${source(`<coral-button theme="${theme}">
    <button type="button">Забронировать</button>
</coral-button>`)}
            <h2>Справочник атрибутов</h2>
            <dl>
                <div><dt><code>theme="inherit"</code></dt><dd>Значение по умолчанию. Оставьте его для обычных блоков лендинга.</dd></div>
                <div><dt><code>theme="light"</code></dt><dd>Фиксирует светлую тему. Используйте на постоянно светлом фоне.</dd></div>
                <div><dt><code>theme="dark"</code></dt><dd>Фиксирует тёмную тему. Используйте на постоянно тёмном фоне.</dd></div>
                <div><dt><code>theme="system"</code></dt><dd>Следует настройкам устройства, даже если на сайте выбрана другая тема.</dd></div>
                <div><dt><code>data-page-theme</code></dt><dd>Задаёт тему всей страницы на элементе <code>&lt;html&gt;</code>. Сайт обычно устанавливает <code>light</code> или <code>dark</code> сам. В разметку блока этот атрибут добавлять не нужно.</dd></div>
            </dl>
        </main>`;
    },
};

export const ThemeCheck = {
    name: 'Проверка тем',
    tags: ['!dev'],
    render: Colors.render,
    play: async ({ canvas, userEvent }) => {
        for (const theme of ['dark', 'light', 'system', 'inherit']) {
            const option = canvas.getByRole('radio', { name: new RegExp(theme + '$') });
            await userEvent.click(option);
            await expect(option).toBeChecked();
            await expect(canvas.getByText(`<coral-button theme="${theme}">`, { exact: false })).toBeVisible();
        }
    },
};

const typeClasses = {
    display: [56, 40, 32, 28],
    heading: [36, 32, 28, 24, 20],
    text: ['base', 24, 20, 16, 14, 12, 10, 8],
};
const typeGroups = Object.entries(typeClasses).map(([family, sizes]) =>
    sizes.map(size => `coral-${family}-${size}`));
const { tablet, note, desktop, wide } = breakpoints.layoutBreakpoints;
const typeWidths = { '': 0, md: tablet, lg: note, xl: desktop, '2xl': wide };
const tagStyles = {
    h1: 'coral-display-28 md:coral-display-32 lg:coral-display-40 2xl:coral-display-56',
    h2: 'coral-heading-24 md:coral-heading-28 lg:coral-heading-32 xl:coral-heading-36',
    h3: 'coral-heading-20 md:coral-heading-24 lg:coral-heading-28 xl:coral-heading-32',
    h4: 'coral-heading-20 lg:coral-heading-24',
    h5: 'coral-heading-20',
    p: 'coral-text-base',
};

function widthRange(from, next) {
    if (!next) return from ? `От ${from} px` : 'Все ширины';
    return from ? `${from}–${next - 1} px` : `До ${next} px`;
}

export const Typography = {
    name: 'Типографика',
    render: () => {
        const [tag, setTag] = useState('h2');
        const classes = tagStyles[tag];
        const styles = classes.split(' ').map(value => {
            const [name, prefix = ''] = value.split(':').reverse();
            return { name, from: typeWidths[prefix] };
        });

        function sample(className) {
            const element = document.createElement(tag);
            element.className = className;
            element.textContent = 'Отдых у моря';
            return element;
        }

        return html`<main class="guide typography-guide">
            <small>Основы</small>
            <h1>Типографика</h1>
            <p>Выберите тег по смыслу текста. Размер шрифта зависит от ширины окна. Готовые классы подставляются автоматически. Заголовки H1–H5 используют Manrope SemiBold (600).</p>
            <div class="type-tools">
                <fieldset>
                    <legend>HTML-тег</legend>
                    ${Object.keys(tagStyles).map(name => html`<label>
                        <input type="radio" name="type-tag" .checked=${tag === name}
                            @change=${() => setTag(name)}>
                        <span>${name.toUpperCase()}</span>
                    </label>`)}
                </fieldset>
            </div>
            <div class="type-samples">
                ${styles.map(({ name, from }, index) => html`<div>
                    <small>${widthRange(from, styles[index + 1]?.from)}</small>
                    ${sample(name)}
                </div>`)}
            </div>
            ${source(sample(classes).outerHTML)}
            <h2>Русская типографика текста</h2>
            <p>Переключатель «Типографика» рядом с темой включён по умолчанию для всех примеров компонентов.
                Он связывает предлоги и союзы со следующим словом, числа с единицами и ценами,
                исправляет кавычки, тире, диапазоны, многоточия и лишние пробелы.</p>
            <p>Controls хранят введённый текст. Обработка применяется к предпросмотру и копируемому HTML,
                где неразрывные пробелы явно записаны как <code>&amp;nbsp;</code>.
                Ручные переносы и HTML-разметка сохраняются. URL, телефоны, электронные и почтовые адреса,
                служебные атрибуты, alt и названия для скринридера остаются исходными.
                Выключите типографику, чтобы получить текст без обработки.</p>
            <h2>Справочник классов</h2>
            <p>Число в названии класса задаёт размер шрифта в пикселях. Для адаптивного основного текста используйте <code>coral-text-base</code>. Стили с префиксами действуют от заданной ширины окна. <code>md:</code> — от ${tablet} px, <code>lg:</code> — от ${note} px, <code>xl:</code> — от ${desktop} px, <code>2xl:</code> — от ${wide} px.</p>
            ${typeGroups.map(group => html`<dl>${group.map(name => html`<div>
                <dt><code>${name}</code></dt><dd class=${name}>Отдых у моря</dd>
            </div>`)}</dl>`)}
        </main>`;
    },
};

export const TypographyCheck = {
    name: 'Проверка типографики',
    tags: ['!dev'],
    render: Typography.render,
    play: async ({ canvas, canvasElement, userEvent }) => {
        await expect(canvas.queryByRole('combobox')).toBeNull();
        await expect(canvas.queryByRole('textbox')).toBeNull();
        for (const [tag, classes] of [
            ['h1', 'coral-display-28 md:coral-display-32 lg:coral-display-40 2xl:coral-display-56'],
            ['h2', 'coral-heading-24 md:coral-heading-28 lg:coral-heading-32 xl:coral-heading-36'],
            ['h3', 'coral-heading-20 md:coral-heading-24 lg:coral-heading-28 xl:coral-heading-32'],
            ['h4', 'coral-heading-20 lg:coral-heading-24'],
            ['h5', 'coral-heading-20'],
            ['p', 'coral-text-base'],
        ]) {
            await userEvent.click(canvas.getByText(tag.toUpperCase()));
            if (tag !== 'p') {
                const samples = canvasElement.querySelectorAll('.type-samples ' + tag);
                await expect(samples).toHaveLength(classes.split(' ').length);
                for (const sample of samples) await expect(getComputedStyle(sample).fontWeight).toBe('600');
            }
            await expect(canvas.getByText(`<${tag} class="${classes}">Отдых у моря</${tag}>`)).toBeVisible();
        }
        await expect(canvas.getByText('Все ширины')).toBeVisible();
    },
};

const layoutTags = ['Завтраки', 'Пляж рядом', 'Для детей', 'Бассейн', 'Спа', 'Wi-Fi'];
const spacingModes = {
    'Все стороны': { '': 'Все стороны' },
    'По осям': { x: 'По горизонтали', y: 'По вертикали' },
    'По сторонам': { t: 'Сверху', r: 'Справа', b: 'Снизу', l: 'Слева' },
};
const spacingSteps = Array.from({ length: 17 }, (_, i) => String(i * 4));

function spacingSelect(label, value, change) {
    return html`<label>${label}
        <select @change=${event => change(event.target.value)}>
            <optgroup label="Адаптивные">
                ${['16:24', '16:48', '20:32'].map(pair => html`<option value=${pair}
                    .selected=${value === pair}>${pair.replace(':', ' → ')} px</option>`)}
            </optgroup>
            <optgroup label="Фиксированные">
                ${spacingSteps.map(step => html`<option value=${step} .selected=${value === step}>${step} px</option>`)}
            </optgroup>
        </select>
    </label>`;
}

function spacingFields(title, state, update) {
    return html`<div class="spacing-group" role="group" aria-label=${title}>
        <h3>${title}</h3>
        <label>Режим
            <select @change=${event => update({ ...state, mode: event.target.value })}>
                ${Object.keys(spacingModes).map(mode => html`<option .selected=${state.mode === mode}>${mode}</option>`)}
            </select>
        </label>
        ${Object.entries(spacingModes[state.mode]).map(([side, label]) =>
            spacingSelect(label, state[side] ?? state[''], value => update({ ...state, [side]: value })))}
    </div>`;
}

function spacingValues(prefix, state) {
    return Object.keys(spacingModes[state.mode]).map(side => [prefix + side, state[side] ?? state['']]);
}

export const Layout = {
    name: 'Сетка и отступы',
    render: () => {
        const [direction, setDirection] = useState('adaptive');
        const [center, setCenter] = useState(false);
        const [count, setCount] = useState(3);
        const [gap, setGap] = useState('16');
        const [margin, setMargin] = useState({ mode: 'Все стороны', '': '16:24' });
        const [padding, setPadding] = useState({ mode: 'Все стороны', '': '16' });
        const [highlight, setHighlight] = useState(true);
        const tags = layoutTags.slice(0, count);
        const spacing = [['gap', gap], ...spacingValues('m', margin), ...spacingValues('p', padding)];

        // В образцах применяем каждый набор классов независимо от ширины окна Storybook.
        function classes(view) {
            const row = direction === 'row' || (direction === 'adaptive' && view === 'desktop');
            const result = [row ? 'coral-flex' : 'coral-flex-col'];
            if (direction === 'adaptive' && !view) result.push('md:coral-flex');
            if (center) result.push('coral-flex-center');
            for (const [property, value] of spacing) {
                const [base, large] = value.split(':');
                const name = 'coral-' + property + '-';
                result.push(name + (view === 'desktop' && large ? large : base));
                if (!view && large) result.push('md:' + name + large);
            }
            return result.join(' ');
        }

        function preview(view, title) {
            const [base, large = base] = gap.split(':');
            return html`<section>
                <h3>${title}</h3>
                <div class="layout-viewport">
                    <div class="layout-frame" style=${'--sample-gap:' + (view === 'desktop' ? large : base) + 'px'}>
                        <div class=${classes(view)}>${tags.map(tag => html`<coral-tag>${tag}</coral-tag>`)}</div>
                    </div>
                </div>
            </section>`;
        }

        return html`<main class="guide layout-guide">
            <small>Основы</small>
            <h1>Сетка и отступы</h1>
            <p>Выберите расположение меток и отступы. В паре 16 → 24 px первое значение действует до ${tablet} px, второе — от ${tablet} px.</p>
            <div class="layout-controls">
                <label>Направление
                    <select @change=${event => setDirection(event.target.value)}>
                        <option value="adaptive">Колонка → строка</option>
                        <option value="row">Строка</option>
                        <option value="column">Колонка</option>
                    </select>
                </label>
                <label>Количество меток
                    <select @change=${event => setCount(Number(event.target.value))}>
                        ${layoutTags.map((_, i) => html`<option .selected=${count === i + 1}>${i + 1}</option>`)}
                    </select>
                </label>
                ${spacingSelect('Интервал (gap)', gap, setGap)}
                <label class="layout-toggle"><input type="checkbox" .checked=${center}
                    @change=${event => setCenter(event.target.checked)}>По центру</label>
                ${spacingFields('Внешние отступы (margin)', margin, setMargin)}
                ${spacingFields('Внутренние отступы (padding)', padding, setPadding)}
            </div>
            <div class="layout-key">
                <label class="layout-toggle"><input type="checkbox" .checked=${highlight}
                    @change=${event => setHighlight(event.target.checked)}>Показать отступы</label>
                ${highlight ? html`<span>Margin</span><span>Padding</span><span>Gap</span><span>Содержимое</span>` : null}
            </div>
            <div class="layout-previews" ?data-highlight=${highlight}>
                ${preview('mobile', 'До ' + tablet + ' px')}
                ${preview('desktop', 'От ' + tablet + ' px')}
            </div>
            ${source(`<div class="${classes()}">
${tags.map(tag => `    <coral-tag>${tag}</coral-tag>`).join('\n')}
</div>`)}
            <h2>Справочник классов</h2>
            <p>Задавайте классы родительскому контейнеру. Вместо N укажите отступ от 0 до 64 px с шагом 4 px.</p>
            <dl>
                <div><dt><code>coral-flex</code></dt><dd>Элементы в строку.</dd></div>
                <div><dt><code>coral-flex-col</code></dt><dd>Элементы в колонку.</dd></div>
                <div><dt><code>coral-flex-center</code></dt><dd>Центрирование по обеим осям с сохранением направления. Эффект виден при наличии свободного места.</dd></div>
                <div><dt><code>coral-m-N</code></dt><dd>Внешний отступ со всех сторон.</dd></div>
                <div><dt><code>coral-p-N</code></dt><dd>Внутренний отступ со всех сторон.</dd></div>
                <div><dt><code>coral-mx-N</code>, <code>coral-py-N</code></dt><dd>Для m и p добавьте x по горизонтали или y по вертикали. Для одной стороны используйте t (верх), r (право), b (низ) или l (лево).</dd></div>
                <div><dt><code>coral-gap-N</code></dt><dd>Интервал между элементами. Для колонок используйте <code>coral-gap-x-N</code>, для рядов — <code>coral-gap-y-N</code>.</dd></div>
            </dl>
            <h2>Пороги ширины</h2>
            <p>Префиксы классов и размер кнопки зависят от окна. Количество колонок, слайды и изображения зависят от ширины контейнера.</p>
            <dl>${Object.entries(breakpoints.layoutBreakpoints).map(([key, width], i) => html`<div>
                <dt>${key} · ${['без префикса', 'md:', 'lg:', 'xl:', '2xl:'][i]}</dt>
                <dd>Окно от ${width} пикс., контейнер от ${breakpoints.containerBreakpoints[key]} пикс.</dd>
            </div>`)}</dl>
        </main>`;
    },
};

export const LayoutCheck = {
    name: 'Проверка сетки и отступов',
    tags: ['!dev'],
    render: Layout.render,
    play: async ({ canvas, userEvent }) => {
        const choose = (name, value) => userEvent.selectOptions(canvas.getByRole('combobox', { name }), value);
        await choose('Направление', 'column');
        await choose('Количество меток', '6');
        await choose('Интервал (gap)', '16:24');
        await userEvent.click(canvas.getByRole('checkbox', { name: 'По центру' }));
        const [margin, padding] = canvas.getAllByRole('combobox', { name: 'Режим' });
        await userEvent.selectOptions(margin, 'По осям');
        await choose('По горизонтали', '0');
        await userEvent.selectOptions(padding, 'По сторонам');
        await expect(margin).toHaveValue('По осям');
        await expect(padding).toHaveValue('По сторонам');
        await choose('Сверху', '16:48');
        await choose('Слева', '20:32');
        await expect(canvas.getByText(/coral-flex-col coral-flex-center coral-gap-16 md:coral-gap-24 coral-mx-0 coral-my-16 md:coral-my-24 coral-pt-16 md:coral-pt-48 coral-pr-16 coral-pb-16 coral-pl-20 md:coral-pl-32/)).toBeVisible();
        await expect(canvas.getAllByText('Wi-Fi')).toHaveLength(2);
        await userEvent.click(canvas.getByRole('checkbox', { name: 'Показать отступы' }));
        await expect(canvas.queryByText('Содержимое')).toBeNull();
    },
};

const pageSize = 60;
const categoryNames = iconGroups.map(group => group.title).sort((a, b) => a.localeCompare(b, 'ru'));
const iconStyles = ['thin', 'regular', 'solid'];

function iconCard({ name, styles }, selected, title) {
    return html`<article class="icon-card">
        <h3>${name}</h3>
        <div>${iconStyles.map(style => {
            const id = styles[style];
            return id && selected.includes(style) ? html`<a href=${'./?path=/story/coral-icon--example&args=icon:' + id}
                target="_top" aria-label=${id.startsWith('ui--') ? name + ' ' + style : title + ', ' + name + ' ' + style} title=${id}>
                <span data-icon=${id} aria-hidden="true"></span>${style}
            </a>` : null;
        })}</div>
    </article>`;
}

export const Icons = {
    name: 'Иконки',
    render: () => {
        const [query, setQuery] = useState('');
        const [selected, setSelected] = useState(iconStyles);
        const [category, setCategory] = useState('');
        const [limit, setLimit] = useState(pageSize);
        const timer = useRef();
        const catalog = useRef();
        const search = useRef();
        const [categoryQuery, setCategoryQuery] = useState('');
        const matches = categoryNames.filter(title => title.toLowerCase().includes(categoryQuery.trim().toLowerCase()));

        function closeMenu(menu) {
            menu.open = false;
            menu.querySelector('summary').focus({ preventScroll: true });
        }

        function chooseCategory(event, title) {
            closeMenu(event.currentTarget.closest('details'));
            setCategory(title);
            setLimit(pageSize);
        }

        function toggleStyle(style) {
            setLimit(pageSize);
            setSelected(selected.includes(style) ? selected.filter(item => item !== style) : [...selected, style]);
        }

        function find(value) {
            clearTimeout(timer.current);
            function apply() {
                setLimit(pageSize);
                setQuery(value.trim());
            }
            if (value.trim()) timer.current = setTimeout(apply, 200);
            else apply();
        }

        function clear() {
            search.current.value = '';
            find('');
            search.current.focus();
        }

        useEffect(() => {
            function closeOutside(event) {
                const menu = catalog.current?.querySelector('.icon-filter[open]');
                if (menu && !menu.contains(event.target)) menu.open = false;
            }
            document.addEventListener('pointerdown', closeOutside);
            return () => {
                clearTimeout(timer.current);
                document.removeEventListener('pointerdown', closeOutside);
            };
        }, []);
        useEffect(() => {
            const observer = new IntersectionObserver(entries => {
                for (const { target, isIntersecting } of entries) {
                    if (!isIntersecting) continue;
                    observer.unobserve(target);
                    const icon = document.createElement('coral-icon');
                    icon.icon = target.dataset.icon;
                    target.replaceChildren(icon);
                }
            }, { rootMargin: '320px' });
            catalog.current.querySelectorAll('[data-icon]:empty').forEach(node => observer.observe(node));
            return () => observer.disconnect();
        }, [query, selected, category, limit]);

        const groups = searchIcons(query, selected, category);
        const count = groups.reduce((sum, group) => sum + group.icons.length, 0);
        const visible = [];
        let remaining = limit;
        for (const { title, icons } of groups) {
            if (remaining <= 0) break;
            visible.push({ title, total: icons.length, icons: icons.slice(0, remaining) });
            remaining -= icons.length;
        }

        return html`<main class="guide icon-catalog" ${ref(el => catalog.current = el)}>
            <small>Основы</small>
            <h1>Иконки</h1>
            <p>Нажмите на нужное начертание иконки. Откроется история «Иконка» с выбранным вариантом. Там можно настроить его и скопировать HTML.</p>
            <div class="icon-tools"
                @focusout=${event => {
                    const menu = event.target.closest('details');
                    if (menu && event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
                }}
                @keydown=${event => {
                    if (event.key !== 'Escape') return;
                    const menu = event.currentTarget.querySelector('details[open]');
                    if (menu) {
                        event.preventDefault();
                        closeMenu(menu);
                    }
                }}>
                <div class="icon-search">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                        stroke-width="1.6" stroke-linecap="round" aria-hidden="true">
                        <circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>
                    </svg>
                    <input type="search" placeholder="Найти иконку" aria-label="Найти иконку"
                        ${ref(el => search.current = el)} @input=${event => find(event.target.value)}>
                    <button type="button" aria-label="Очистить поиск" @click=${clear}>
                        <svg width="13" height="13" viewBox="0 0 18 18" stroke="currentColor"
                            stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m4 4 10 10M14 4 4 14"/></svg>
                    </button>
                </div>
                <details class="icon-filter icon-categories" name="icon-filters" @toggle=${event => {
                    const menu = event.currentTarget;
                    if (menu.open) {
                        menu.querySelector('input').focus({ preventScroll: true });
                        menu.querySelector('.icon-options').scrollTop = 0;
                    } else setCategoryQuery('');
                }}>
                    <summary class=${category ? 'active' : ''}>${category || 'Все категории'}</summary>
                    <div class="icon-filter-panel">
                        <input type="search" aria-label="Найти категорию" placeholder="Найти категорию"
                            .value=${categoryQuery} @input=${event => setCategoryQuery(event.target.value)}
                            @keydown=${event => {
                                if (event.key === 'Enter' && matches.length === 1) chooseCategory(event, matches[0]);
                            }}>
                        <div class="icon-options">
                            ${['', ...matches].map(title => html`<button type="button" aria-pressed=${category === title}
                                @click=${event => chooseCategory(event, title)}>${title || 'Все категории'}</button>`)}
                            ${matches.length ? null : html`<span role="status">Категория не найдена</span>`}
                        </div>
                    </div>
                </details>
                <details class="icon-filter" name="icon-filters">
                    <summary class=${selected.length === iconStyles.length ? '' : 'active'}>
                        Начертания${selected.length === iconStyles.length ? '' : ' · ' + selected.length}
                    </summary>
                    <div class="icon-filter-panel">
                        ${iconStyles.map(style => html`<label>
                            <input type="checkbox" .checked=${selected.includes(style)}
                                @change=${() => toggleStyle(style)}>
                            ${style[0].toUpperCase() + style.slice(1)}
                        </label>`)}
                        <button type="button" class="icon-all" @click=${() => {
                            setLimit(pageSize);
                            setSelected(iconStyles);
                        }}>Выбрать все</button>
                    </div>
                </details>
            </div>
            <div class="icon-search-meta">
                <span>Например, «самолёт», plane или transportation-plane-regular</span>
                <span role="status">${!selected.length ? 'Выберите начертание' : !count ? 'Ничего не найдено'
                    : query || category || selected.length < iconStyles.length ? 'Найдено: ' + count : 'Всего рисунков: ' + count}</span>
            </div>
            ${repeat(visible, group => group.title, ({ title, icons, total }) => html`<section class="icon-group">
                <h2>${title} <span>${total}</span></h2>
                <div class="icon-grid">${repeat(icons, icon => icon.name, icon => iconCard(icon, selected, title))}</div>
            </section>`)}
            ${limit < count ? html`<button class="icon-more" type="button"
                @click=${() => setLimit(limit + pageSize)}>Показать ещё ${Math.min(pageSize, count - limit)}</button>` : null}
        </main>`;
    },
};

export const IconFilters = {
    name: 'Проверка фильтров иконок',
    tags: ['!dev'],
    render: Icons.render,
    play: async ({ canvas, userEvent }) => {
        const input = canvas.getByRole('searchbox', { name: 'Найти иконку' });
        await userEvent.click(canvas.getByRole('button', { name: 'Показать ещё 60' }));
        await expect(canvas.getAllByRole('article')).toHaveLength(120);
        await userEvent.click(canvas.getByText('Все категории', { selector: 'summary' }));
        await userEvent.type(canvas.getByRole('searchbox', { name: 'Найти категорию' }), 'транс');
        await userEvent.click(canvas.getByRole('button', { name: 'Транспорт' }));
        await userEvent.type(input, 'самолёт');
        await expect(await canvas.findByRole('link', { name: 'Транспорт, plane regular' }))
            .toHaveAttribute('href', './?path=/story/coral-icon--example&args=icon:transportation-plane-regular');
        await userEvent.click(canvas.getByText('Транспорт', { selector: 'summary' }));
        await userEvent.click(canvas.getByRole('button', { name: 'Все категории' }));
        await userEvent.clear(input);
        await userEvent.type(input, 'солнце');
        await expect(await canvas.findByRole('link', { name: 'sunlight regular' })).toBeVisible();
        await userEvent.click(canvas.getByText('Начертания', { selector: 'summary' }));
        const regular = canvas.getByRole('checkbox', { name: 'Regular' });
        await userEvent.click(regular);
        await expect(canvas.queryByRole('link', { name: 'sunlight regular' })).toBeNull();
        await userEvent.click(canvas.getByRole('button', { name: 'Выбрать все' }));
        await userEvent.keyboard('{Escape}');
        await expect(regular).not.toBeVisible();
        await expect(canvas.getByRole('link', { name: 'sunlight regular' }))
            .toHaveAttribute('href', './?path=/story/coral-icon--example&args=icon:ui--sunlight--regular');
        await userEvent.click(canvas.getByRole('button', { name: 'Очистить поиск' }));
    },
};

// Проверяем редакторские правила отдельно от размера и начертания шрифта.
export const TextFormattingCheck = {
    name: 'Проверка русской типографики',
    tags: ['!dev'],
    args: { text: 'Отдых на море и 7 ночей за 150 000 ₽ - это "лето"... 5-10 дней' },
    argTypes: { text: { name: 'Текст', control: 'text' } },
    render: (args, { globals }) => {
        const template = document.createElement('template');
        template.innerHTML = `<p>Отдых в <strong>Сочи</strong><br>у моря</p>
<coral-button><button type="button"></button></coral-button>
<a href="https://example.org/a--b?q=5-10" aria-label="Отдых в Сочи">https://example.org/a--b?q=5-10</a>
<a href="tel:4951234567">495-1234567</a>
<address>улица Мира - 1</address>`;
        template.content.querySelector('button').textContent = args.text;
        applyTypography(template.content, globals.typography !== false);
        const code = template.innerHTML.replaceAll('\u00a0', '&nbsp;');
        return html`<main class="guide"><h1>Русская типографика текста</h1>
            <div class="demo">${template.content}</div>${source(code)}</main>`;
    },
    play: async ({ canvasElement, args, globals }) => {
        const enabled = globals.typography !== false;
        const demo = canvasElement.querySelector('.demo');
        await expect(demo.querySelector('button').textContent).toBe(typographyText(args.text, enabled));
        await expect(demo.querySelector('p').innerHTML).toBe(enabled
            ? 'Отдых в&nbsp;<strong>Сочи</strong><br>у&nbsp;моря'
            : 'Отдых в <strong>Сочи</strong><br>у моря');
        await expect(demo.querySelector('a')).toHaveAttribute('href', 'https://example.org/a--b?q=5-10');
        await expect(demo.querySelector('a')).toHaveAttribute('aria-label', 'Отдых в Сочи');
        await expect(demo.querySelector('a').textContent).toBe('https://example.org/a--b?q=5-10');
        await expect(demo.querySelector('address').textContent).toBe('улица Мира - 1');
        await expect(demo.querySelector('a[href^="tel:"]').textContent).toBe('495-1234567');
        for (const [input, output] of typographyCases) await expect(typographyText(input)).toBe(output);
    },
};
