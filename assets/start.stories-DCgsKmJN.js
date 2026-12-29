import{e as t}from"./iframe-KJbaTiqL.js";import{m as l,e as n}from"./component-DZJYgplx.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-BMigyZmU.js";const s="1.0.5",u={id:"start",title:"Начало работы"},i=["coral-button","coral-tabs","coral-accordion","coral-image","coral-pictorial","coral-icon","coral-slider","coral-contact-generic","coral-popup","coral-timer"],o={name:"Знакомство с библиотекой",render:()=>t`<main class="guide welcome">
        <div class="doc-meta">
            <span>Coral Travel</span>
            <code>Версия ${s} · Ветка dev</code>
        </div>
        <header class="welcome-cover">
            <h1>Corallium</h1>
            <p>Библиотека компонентов для страниц Coral Travel. Выберите компонент, настройте его в Storybook и скопируйте готовый HTML.</p>
        </header>

        <nav aria-labelledby="directory-title">
            <h2 id="directory-title">Содержание</h2>
            <ol class="directory">
                <li><a target="_top" href="./?path=/story/basics--colors">Основы</a></li>
                ${i.map(e=>t`<li>
                    <a target="_top" href=${`./?path=/story/${e}--example`}>${n[e].group}</a>
                </li>`)}
            </ol>
        </nav>

        <section class="doc-section">
            <h2>Подключение на сайт</h2>
            <p>Если библиотека уже подключена, скопируйте только разметку компонента. Иначе добавьте скрипт один раз на страницу. Сверьте его адрес с опубликованной версией в системе управления сайтом.</p>
            ${l(`<script defer src="https://b2ccdn.coral.ru/content/lib/corallium/corallium.js"><\/script>
<coral-button trait="vivid"><button type="button">Выбрать тур</button></coral-button>`)}
            <p>Для служебных классов подключите <code>corallium.css</code> и шрифт Manrope.
                При установке через пакетный менеджер путь к стилям — <code>@coraltravelcenter/corallium/coral/utilities.css</code>.</p>
        </section>

        <section class="doc-section">
            <h2>Как работать с примерами</h2>
            <h3>Настройка компонента</h3>
            <p>Выберите тему на верхней панели. Меняйте параметры в панели Controls.
                Предпросмотр и HTML обновляются вместе. Чтобы вернуть исходные значения, нажмите «Сбросить».</p>
            <h3>Типографика текста</h3>
            <p>По умолчанию Storybook расставляет неразрывные пробелы, кавычки и тире в русском тексте, включая подписи кнопок.
                В HTML неразрывный пробел записывается как <code>&amp;nbsp;</code>. В Controls остаётся исходный текст.</p>
            <p>Отключить обработку можно на верхней панели. Подробнее о правилах — в разделе
                <a target="_top" href="./?path=/story/basics--typography">«Основы → Типографика»</a>.</p>
            <h3>Атрибуты и свойства</h3>
            <p>В документации рядом с HTML-атрибутом указано свойство JavaScript.
                Например, атрибуту <code>icon-size</code> соответствует свойство <code>iconSize</code>.
                Чтобы выключить логический параметр в HTML, удалите атрибут целиком.</p>
            <h3>Содержимое и оформление</h3>
            <p>Атрибут <code>slot</code> указывает, где внутри компонента появится вложенный элемент.
                Для оформления отдельных частей используйте CSS. Селектор <code>coral-slider::part(nav-prev-button)</code>
                выбирает кнопку перехода к предыдущему слайду.</p>
        </section>

        <section class="doc-section">
            <h2>Переход со старой версии</h2>
            <ul>
                <li>В слайдере замените атрибут <code>slides</code> на <code>layout</code>.</li>
                <li>Проверьте ширину контейнера и задайте изображения для обеих тем.</li>
                <li>На одной странице подключайте только одну реализацию каждого тега.</li>
            </ul>
            <p>Здесь показана версия из ветки <code>dev</code>. На сайте может использоваться более ранняя версия.
                Сверьте <a href="https://github.com/CoralTravelCenter/corallium-lit/releases" target="_blank" rel="noopener">выпуски</a>
                и <a href="https://github.com/CoralTravelCenter/corallium-lit/commits/dev/" target="_blank" rel="noopener">историю изменений</a>.</p>
        </section>
    </main>`},b=["Welcome"];var c,r,a;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
    name: 'Знакомство с библиотекой',
    render: () => html\`<main class="guide welcome">
        <div class="doc-meta">
            <span>Coral Travel</span>
            <code>Версия \${version} · Ветка dev</code>
        </div>
        <header class="welcome-cover">
            <h1>Corallium</h1>
            <p>Библиотека компонентов для страниц Coral Travel. Выберите компонент, настройте его в Storybook и скопируйте готовый HTML.</p>
        </header>

        <nav aria-labelledby="directory-title">
            <h2 id="directory-title">Содержание</h2>
            <ol class="directory">
                <li><a target="_top" href="./?path=/story/basics--colors">Основы</a></li>
                \${sections.map(tag => html\`<li>
                    <a target="_top" href=\${\`./?path=/story/\${tag}--example\`}>\${examples[tag].group}</a>
                </li>\`)}
            </ol>
        </nav>

        <section class="doc-section">
            <h2>Подключение на сайт</h2>
            <p>Если библиотека уже подключена, скопируйте только разметку компонента. Иначе добавьте скрипт один раз на страницу. Сверьте его адрес с опубликованной версией в системе управления сайтом.</p>
            \${source(\`<script defer src="https://b2ccdn.coral.ru/content/lib/corallium/corallium.js"><\/script>
<coral-button trait="vivid"><button type="button">Выбрать тур</button></coral-button>\`)}
            <p>Для служебных классов подключите <code>corallium.css</code> и шрифт Manrope.
                При установке через пакетный менеджер путь к стилям — <code>@coraltravelcenter/corallium/coral/utilities.css</code>.</p>
        </section>

        <section class="doc-section">
            <h2>Как работать с примерами</h2>
            <h3>Настройка компонента</h3>
            <p>Выберите тему на верхней панели. Меняйте параметры в панели Controls.
                Предпросмотр и HTML обновляются вместе. Чтобы вернуть исходные значения, нажмите «Сбросить».</p>
            <h3>Типографика текста</h3>
            <p>По умолчанию Storybook расставляет неразрывные пробелы, кавычки и тире в русском тексте, включая подписи кнопок.
                В HTML неразрывный пробел записывается как <code>&amp;nbsp;</code>. В Controls остаётся исходный текст.</p>
            <p>Отключить обработку можно на верхней панели. Подробнее о правилах — в разделе
                <a target="_top" href="./?path=/story/basics--typography">«Основы → Типографика»</a>.</p>
            <h3>Атрибуты и свойства</h3>
            <p>В документации рядом с HTML-атрибутом указано свойство JavaScript.
                Например, атрибуту <code>icon-size</code> соответствует свойство <code>iconSize</code>.
                Чтобы выключить логический параметр в HTML, удалите атрибут целиком.</p>
            <h3>Содержимое и оформление</h3>
            <p>Атрибут <code>slot</code> указывает, где внутри компонента появится вложенный элемент.
                Для оформления отдельных частей используйте CSS. Селектор <code>coral-slider::part(nav-prev-button)</code>
                выбирает кнопку перехода к предыдущему слайду.</p>
        </section>

        <section class="doc-section">
            <h2>Переход со старой версии</h2>
            <ul>
                <li>В слайдере замените атрибут <code>slides</code> на <code>layout</code>.</li>
                <li>Проверьте ширину контейнера и задайте изображения для обеих тем.</li>
                <li>На одной странице подключайте только одну реализацию каждого тега.</li>
            </ul>
            <p>Здесь показана версия из ветки <code>dev</code>. На сайте может использоваться более ранняя версия.
                Сверьте <a href="https://github.com/CoralTravelCenter/corallium-lit/releases" target="_blank" rel="noopener">выпуски</a>
                и <a href="https://github.com/CoralTravelCenter/corallium-lit/commits/dev/" target="_blank" rel="noopener">историю изменений</a>.</p>
        </section>
    </main>\`,
}`,...(a=(r=o.parameters)==null?void 0:r.docs)==null?void 0:a.source}}};export{o as Welcome,b as __namedExportsOrder,u as default};
