import{c as r}from"./iframe-CzVUWUwz.js";import{b as s,e as a}from"./component-CB6SIJh8.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-DTw3pji1.js";const n="1.0.5",h={id:"start",title:"Начало работы"},i=["coral-button","coral-tabs","coral-accordion","coral-image","coral-pictorial","coral-icon","coral-slider","coral-contact","coral-popup","coral-timer"],o={name:"Знакомство с библиотекой",render:()=>r`<main class="guide">
        <small>Coral Travel · Версия ${n} · Ветка dev</small>
        <h1>Corallium</h1>
        <p>Соберите страницу из готовых компонентов. В каждом примере можно посмотреть результат, изменить параметры и скопировать разметку для сайта.</p>
        <nav class="directory" aria-label="Разделы документации">
            <a target="_top" href="./?path=/story/basics--colors"><small>Дизайн-система</small><strong>Основы</strong></a>
            ${i.map(e=>r`<a target="_top" href=${`./?path=/story/${e}--example`}>
                <small>${a[e].title}</small><strong>${a[e].group}</strong>
            </a>`)}
        </nav>
        <h2>Подключение на сайт</h2>
        <p>Если платформа уже подключила библиотеку, добавьте только разметку кнопки. Иначе подключите скрипт один раз на страницу. Сверьте адрес с опубликованной версией в системе управления сайтом.</p>
        ${s(`<script defer src="https://b2ccdn.coral.ru/content/lib/corallium/corallium.js"><\/script>
<coral-button trait="vivid"><button type="button">Выбрать тур</button></coral-button>`)}
        <p>Для служебных классов подключите стили из сборки corallium.css и шрифт Manrope. В проекте с пакетным менеджером путь к стилям — <code>@coraltravelcenter/corallium/coral/utilities.css</code>.</p>
        <h2>Как читать примеры</h2>
        <p>Выберите тему на верхней панели. Меняйте параметры под примером или в панели Controls. Предпросмотр и HTML обновляются вместе. Чтобы вернуться к исходному варианту, нажмите «Сбросить».</p>
        <p>Атрибуты записываются через дефис. В таблице рядом с атрибутом указано свойство JavaScript, например <code>icon-size</code> и <code>iconSize</code>. Чтобы выключить логический параметр, удалите атрибут целиком.</p>
        <p>Вложенный элемент с атрибутом <code>slot</code> попадает в указанное место шаблона. Для оформления открытых частей компонента используйте <code>coral-slider::part(nav-prev-button)</code>.</p>
        <h2>Переход со старой версии</h2>
        <p>Замените <code>slides</code> у слайдера на <code>layout</code>. Проверьте ширину контейнера и задайте изображения для обеих тем. Загружайте только одну реализацию каждого тега.</p>
        <p>Здесь показана разработка из dev. На сайте может использоваться более ранняя версия. Сверяйте <a href="https://github.com/CoralTravelCenter/corallium-lit/releases" target="_blank" rel="noopener">выпуски</a> и <a href="https://github.com/CoralTravelCenter/corallium-lit/commits/dev/" target="_blank" rel="noopener">историю изменений</a>.</p>
    </main>`},b=["Welcome"];var t,l,c;o.parameters={...o.parameters,docs:{...(t=o.parameters)==null?void 0:t.docs,source:{originalSource:`{
    name: 'Знакомство с библиотекой',
    render: () => html\`<main class="guide">
        <small>Coral Travel · Версия \${version} · Ветка dev</small>
        <h1>Corallium</h1>
        <p>Соберите страницу из готовых компонентов. В каждом примере можно посмотреть результат, изменить параметры и скопировать разметку для сайта.</p>
        <nav class="directory" aria-label="Разделы документации">
            <a target="_top" href="./?path=/story/basics--colors"><small>Дизайн-система</small><strong>Основы</strong></a>
            \${sections.map(tag => html\`<a target="_top" href=\${\`./?path=/story/\${tag}--example\`}>
                <small>\${examples[tag].title}</small><strong>\${examples[tag].group}</strong>
            </a>\`)}
        </nav>
        <h2>Подключение на сайт</h2>
        <p>Если платформа уже подключила библиотеку, добавьте только разметку кнопки. Иначе подключите скрипт один раз на страницу. Сверьте адрес с опубликованной версией в системе управления сайтом.</p>
        \${source(\`<script defer src="https://b2ccdn.coral.ru/content/lib/corallium/corallium.js"><\/script>
<coral-button trait="vivid"><button type="button">Выбрать тур</button></coral-button>\`)}
        <p>Для служебных классов подключите стили из сборки corallium.css и шрифт Manrope. В проекте с пакетным менеджером путь к стилям — <code>@coraltravelcenter/corallium/coral/utilities.css</code>.</p>
        <h2>Как читать примеры</h2>
        <p>Выберите тему на верхней панели. Меняйте параметры под примером или в панели Controls. Предпросмотр и HTML обновляются вместе. Чтобы вернуться к исходному варианту, нажмите «Сбросить».</p>
        <p>Атрибуты записываются через дефис. В таблице рядом с атрибутом указано свойство JavaScript, например <code>icon-size</code> и <code>iconSize</code>. Чтобы выключить логический параметр, удалите атрибут целиком.</p>
        <p>Вложенный элемент с атрибутом <code>slot</code> попадает в указанное место шаблона. Для оформления открытых частей компонента используйте <code>coral-slider::part(nav-prev-button)</code>.</p>
        <h2>Переход со старой версии</h2>
        <p>Замените <code>slides</code> у слайдера на <code>layout</code>. Проверьте ширину контейнера и задайте изображения для обеих тем. Загружайте только одну реализацию каждого тега.</p>
        <p>Здесь показана разработка из dev. На сайте может использоваться более ранняя версия. Сверяйте <a href="https://github.com/CoralTravelCenter/corallium-lit/releases" target="_blank" rel="noopener">выпуски</a> и <a href="https://github.com/CoralTravelCenter/corallium-lit/commits/dev/" target="_blank" rel="noopener">историю изменений</a>.</p>
    </main>\`,
}`,...(c=(l=o.parameters)==null?void 0:l.docs)==null?void 0:c.source}}};export{o as Welcome,b as __namedExportsOrder,h as default};
