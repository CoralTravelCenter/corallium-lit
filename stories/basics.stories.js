import { html } from 'lit';
import * as tokens from '../src/coral/styling/figma-vars.js';
import { validIconIds } from '../src/common/icons.ts';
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
    name: 'Отступы и адаптивная вёрстка',
    render: () => html`<main class="guide"><small>Основы</small><h1>Отступы и адаптивная вёрстка</h1>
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

export const Icons = {
    name: 'Поиск иконок',
    render: () => {
        const name = document.createElement('input');
        name.type = 'search';
        name.placeholder = 'Например, sunlight';
        const list = document.createElement('div');
        const result = document.createElement('p');
        result.setAttribute('aria-live', 'polite');
        list.className = 'directory';
        function find() {
            const matches = validIconIds.filter(id => id.includes(name.value.trim().toLowerCase()));
            result.textContent = `Найдено: ${matches.length}. Показано: ${Math.min(matches.length, 16)}.`;
            list.replaceChildren(...matches.slice(0, 16).map(id => {
                const link = document.createElement('a');
                link.href = './?path=/story/highlights--coral-icon&args=icon:' + id;
                link.target = '_top';
                const icon = document.createElement('coral-icon');
                icon.icon = id;
                link.append(icon, document.createElement('br'), id);
                return link;
            }));
        }
        name.oninput = find;
        find();
        return html`<main class="guide"><small>Основы</small><h1>Поиск иконок</h1>
            <p>Введите часть имени. Выберите иконку, чтобы настроить размер и скопировать разметку. Изображения загружаются с CDN.</p>
            <div class="fields"><label>Имя иконки ${name}</label></div>${result}${list}</main>`;
    },
};
