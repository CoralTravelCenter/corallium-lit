import { html } from 'lit';
import * as tokens from '../src/coral/styling/figma-vars.js';
import { ref } from 'lit/directives/ref.js';
import { repeat } from 'lit/directives/repeat.js';
import { useEffect, useRef, useState } from 'storybook/preview-api';
import { expect } from 'storybook/test';
import { iconGroups, searchIcons } from './icon-catalog.js';
import breakpoints from '../src/common/layout-breakpoints.json';
import { source } from './component.js';

export default { id: 'basics', title: 'Основы' };

export const Colors = {
    name: 'Цвета и темы',
    render: (_, { globals }) => html`<main class="guide"><small>Основы</small>
        <h1>Цвета и темы</h1>
        <p>Переключите тему на верхней панели. Цвета берутся из тех же переменных, что и компоненты.</p>
        <div class="swatches">${Object.entries({
            color_text_dark: 'Основной текст', color_text_highlight: 'Акцент',
            color_base_item_bg_1: 'Подложка карточки', color_base_item_bg_2: 'Тёплая подложка',
            color_brand_pacific_blue: 'Фирменный синий', color_brand_logo_mark_1: 'Оранжевый',
        }).map(([key, title]) => {
            const token = key + '__' + globals.theme;
            const value = tokens[token];
            return html`<article><i style=${'background:' + value}></i><strong>${title}</strong>
                <br><code>${value}<br>${token}</code></article>`;
        })}</div>
        <h2>Наследование</h2>
        <p>Для всей страницы задайте data-page-theme на html. Компоненты с theme="inherit" наследуют тему родителя. Значения light и dark фиксируют тему, system следует настройке устройства.</p>
        ${source('<coral-button theme="dark"><button type="button">Подробнее</button></coral-button>')}
    </main>`,
};

export const Typography = {
    name: 'Типографика',
    render: () => html`<main class="guide"><small>Основы</small><h1>Типографика</h1>
        <p>Уровень заголовка задаёт структуру документа. Класс управляет начертанием, размером и высотой строки. Для адаптивного основного текста используйте coral-text-base.</p>
        ${Object.entries({ display: [56, 40, 32], heading: [36, 32, 28, 24, 20], text: [24, 20, 16, 14, 12, 10, 8] }).map(([family, sizes]) =>
            html`<dl>${sizes.map(size => html`<div><dt><code>coral-${family}-${size}</code></dt>
                <dd class=${`coral-${family}-${size}`}>Отдых у моря</dd></div>`)}</dl>`)}
        ${source('<h2 class="coral-heading-24 md:coral-heading-32">Отели у моря</h2>')}
    </main>`,
};

export const Layout = {
    name: 'Сетка и отступы',
    render: () => html`<main class="guide"><small>Основы</small><h1>Сетка и отступы</h1>
        <p>Числа от 0 до 64 с шагом 4 задают пиксели. Для внешних отступов используйте m, для внутренних — p, для интервалов между элементами — gap. Добавьте x или y для оси, t, b, l или r для стороны.</p>
        <section class="demo coral-flex-col md:coral-flex coral-gap-16">
            <coral-tag>Завтраки</coral-tag><coral-tag>Пляж рядом</coral-tag><coral-tag>Для детей</coral-tag>
        </section>
        ${source(`<div class="coral-flex-col md:coral-flex coral-gap-16">
    <coral-tag>Завтраки</coral-tag>
    <coral-tag>Пляж рядом</coral-tag>
    <coral-tag>Для детей</coral-tag>
</div>`)}
        <p>До 768 пикселей метки идут в колонку, затем в строку. Класс coral-flex-center центрирует по обеим осям и сохраняет направление.</p>
        <h2>Пороги ширины</h2>
        <p>Префиксы классов и размер кнопки зависят от окна. Количество колонок, слайды и изображения зависят от ширины контейнера.</p>
        <dl>${Object.entries(breakpoints.layoutBreakpoints).map(([key, width], i) => html`<div>
            <dt>${key} · ${['без префикса', 'md:', 'lg:', 'xl:', '2xl:'][i]}</dt>
            <dd>Окно от ${width} пикс., контейнер от ${breakpoints.containerBreakpoints[key]} пикс.</dd>
        </div>`)}</dl>
    </main>`,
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
                    icon.iconSize = '32px';
                    icon.symbolSize = '30px';
                    icon.backColor = 'transparent';
                    icon.foreColor = 'var(--catalog-icon-color)';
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
