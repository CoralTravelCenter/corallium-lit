import '../src/coral/lib/index.ts';

type PlaygroundWindow = typeof globalThis & {
    __coralliumPlaygroundCleanup__?: () => void;
};

const PLAYGROUND_PATH = '/monkey';
const HOST_ID = 'monkey-app';
const APP_ID = 'corallium-playground-app';
const APP_STYLE_ID = `${APP_ID}-styles`;
const PAGE_STYLE_ID = `${APP_ID}-page-styles`;

if (!isPlaygroundRoute()) {
    throw new Error(`Corallium playground must run only on ${PLAYGROUND_PATH}`);
}

const appStyles = `
    #${APP_ID} {
        display: grid;
        gap: 32px;
    }

    #${APP_ID} .playground-section {
        display: grid;
        gap: 20px;
        padding: 24px;
        border-radius: 24px;
        background: rgba(255, 255, 255, 0.88);
        box-shadow: 0 16px 40px rgba(17, 24, 39, 0.08);
    }

    #${APP_ID} .playground-section > h2,
    #${APP_ID} .playground-section > p {
        margin: 0;
    }

    #${APP_ID} .playground-inline {
        display: flex;
        flex-wrap: wrap;
        gap: 16px;
        align-items: center;
    }

    #${APP_ID} .playground-grid {
        display: grid;
        gap: 20px;
    }

    #${APP_ID} .playground-grid.two-columns {
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    }

    #${APP_ID} .playground-sample-image {
        position: relative;
        min-height: 260px;
        border-radius: 24px;
        overflow: hidden;
    }

    #${APP_ID} .playground-note {
        color: #516079;
        font-size: 14px;
        line-height: 1.5;
    }
`;

const pageStyles = `
    html.${APP_ID}-active {
        background: #f5f7fb;
    }

    body.${APP_ID}-active {
        margin: 0;
        min-height: 100vh;
        background:
            radial-gradient(circle at top left, rgba(255, 255, 255, 0.9), transparent 38%),
            linear-gradient(180deg, #f5f7fb 0%, #ebf0f8 100%);
    }
`;

const appMarkup = `
    <section class="playground-section">
        <h2>Buttons and groups</h2>
        <p class="playground-note">Проверяем все основные варианты кнопок и наследование параметров внутри групп.</p>
        <div class="playground-grid two-columns">
            <coral-button-group>
                <coral-button icon-prefix="ui--cart--regular">
                    <button type="button">Vivid</button>
                </coral-button>
                <coral-button trait="pale">
                    <button type="button">Pale</button>
                </coral-button>
                <coral-button trait="ghost" shape="rounded">
                    <button type="button">Ghost</button>
                </coral-button>
                <coral-button trait="inline" icon-suffix="ui--arrowupright--regular">
                    <a href="https://www.coral.ru/" target="_blank" rel="noreferrer">Inline link</a>
                </coral-button>
            </coral-button-group>

            <coral-button-group shape="rounded" size="medium" trait="ghost" primary-trait="vivid">
                <coral-button primary icon-prefix="ui--cart--regular">
                    <button type="button">Primary in group</button>
                </coral-button>
                <coral-button>
                    <button type="button">Secondary</button>
                </coral-button>
                <coral-button disabled>
                    <button type="button">Disabled</button>
                </coral-button>
            </coral-button-group>
        </div>
    </section>

    <section class="playground-section">
        <h2>Icons, tags and navigation</h2>
        <div class="playground-inline">
            <coral-icon icon="ui--info--solid"></coral-icon>
            <coral-icon icon="ui--cart--regular" shape="rounded" icon-size="48px" symbol-size="24px"></coral-icon>
            <coral-tag icon="ui--map--solid">Москва, Россия</coral-tag>
            <coral-tag>Без иконки</coral-tag>
            <coral-nav-button preset="left"></coral-nav-button>
            <coral-nav-button preset="right"></coral-nav-button>
            <coral-nav-button preset="up" disabled></coral-nav-button>
            <coral-nav-button preset="down" shape="rounded"></coral-nav-button>
        </div>
        <coral-pager data-playground-pager="discrete" scale="discrete" shifters="on"></coral-pager>
        <coral-pager data-playground-pager="continuous" scale="continuous" shifters="off"></coral-pager>
    </section>

    <section class="playground-section">
        <h2>Main banner</h2>
        <coral-main-banner theme="light">
            <coral-image slot="visual-phone-light" tone="dark" src="https://b2ccdn.coral.ru/content/img/russia/mantera%20Resort%20Congress.png"></coral-image>
            <coral-image slot="visual-tablet-light" tone="dark" src="https://b2ccdn.coral.ru/content/img/russia/mantera%20Resort%20Congress.png"></coral-image>
            <coral-image slot="visual-note-light" tone="dark" src="https://b2ccdn.coral.ru/content/img/russia/mantera%20Resort%20Congress.png"></coral-image>
            <coral-image slot="visual-desktop-light" tone="dark" src="https://b2ccdn.coral.ru/content/img/russia/mantera%20Resort%20Congress.png"></coral-image>
            <coral-image slot="visual-wide-light" tone="dark" src="https://b2ccdn.coral.ru/content/img/russia/mantera%20Resort%20Congress.png"></coral-image>
            <coral-image slot="visual-phone-dark" tone="dark" src="https://b2ccdn.coral.ru/content/img/russia/mantera%20Resort%20Congress.png"></coral-image>
            <coral-image slot="visual-tablet-dark" tone="dark" src="https://b2ccdn.coral.ru/content/img/russia/mantera%20Resort%20Congress.png"></coral-image>
            <coral-image slot="visual-note-dark" tone="dark" src="https://b2ccdn.coral.ru/content/img/russia/mantera%20Resort%20Congress.png"></coral-image>
            <coral-image slot="visual-desktop-dark" tone="dark" src="https://b2ccdn.coral.ru/content/img/russia/mantera%20Resort%20Congress.png"></coral-image>
            <coral-image slot="visual-wide-dark" tone="dark" src="https://b2ccdn.coral.ru/content/img/russia/mantera%20Resort%20Congress.png"></coral-image>
            <span slot="preface">АКЦИЯ «РАННЕЕ БРОНИРОВАНИЕ»</span>
            <h2 slot="line">Экскурсионные туры в&nbsp;Мурманск</h2>
            <span slot="subline">Отправьтесь в&nbsp;край северного сияния</span>
            <coral-button-group slot="actions" trait="pale">
                <coral-button trait="pale">
                    <button>Выбрать тур</button>
                </coral-button>
            </coral-button-group>
            <span slot="geotag">Где-то за Полярным кругом</span>
        </coral-main-banner>
    </section>

    <section class="playground-section">
        <h2>Intro</h2>
        <coral-intro theme="light">
            <h2 slot="heading">Отели на&nbsp;любой вкус</h2>
            <p slot="body">Хургада&nbsp;— великолепное направление для отдыха у&nbsp;Красного моря, где вас ожидают солнечные пляжи, кристально чистая вода и&nbsp;незабываемые приключения. Здесь найдется отель на&nbsp;любой вкус и&nbsp;бюджет: семейные отели с&nbsp;большой территорией и&nbsp;анимацией, молодежные отели с&nbsp;активной ночной жизнью, романтичные отели для пар и&nbsp;уютные уединенные отели для спокойного отдыха.</p>
            <coral-button-group slot="actions">
                <coral-button>
                    <button>Выбрать тур</button>
                </coral-button>
            </coral-button-group>
        </coral-intro>
    </section>

    <section class="playground-section">
        <h2>Pictorials</h2>
        <div class="playground-grid">
            <coral-pictorial theme="light" trait="plain" layout="normal">
                ${renderPictorialVisuals()}
                <h3 slot="heading">Plain / Normal</h3>
                <p slot="body">Базовый вариант pictorial с обычным порядком визуального и текстового блока.</p>
                <p slot="cta">Воспользуйтесь выгодным предложением</p>
                <coral-button-group slot="actions" trait="inline" primary-trait="vivid">
                    <coral-button primary icon-prefix="ui--cart--regular">
                        <button type="button">Забронировать отель</button>
                    </coral-button>
                    <coral-button icon-suffix="ui--arrowupright--regular">
                        <a href="https://www.coral.ru/hotels/russia/hotel-grand-hotel-zhemchuzhina-sochi/" target="_blank" rel="noreferrer">Подробнее</a>
                    </coral-button>
                </coral-button-group>
            </coral-pictorial>

            <coral-pictorial theme="light" trait="plain" layout="alt">
                ${renderPictorialVisuals()}
                <h3 slot="heading">Plain / Alt</h3>
                <p slot="body">Тот же спокойный вариант, но с обратным расположением контентной части.</p>
                <p slot="cta">Альтернативная композиция</p>
                <coral-button-group slot="actions" trait="inline" primary-trait="vivid">
                    <coral-button primary>
                        <button type="button">Открыть подборку</button>
                    </coral-button>
                    <coral-button icon-suffix="ui--arrowupright--regular">
                        <a href="https://www.coral.ru/" target="_blank" rel="noreferrer">Подробнее</a>
                    </coral-button>
                </coral-button-group>
            </coral-pictorial>

            <coral-pictorial theme="light" trait="vivid" layout="normal">
                ${renderPictorialVisuals()}
                <h3 slot="heading">Vivid / Normal</h3>
                <p slot="body">Яркий стеклянный вариант с текстом поверх изображения и обычным направлением layout.</p>
                <p slot="cta">Витринный сценарий</p>
                <coral-button-group slot="actions" primary-trait="pale">
                    <coral-button primary>
                        <button type="button">Выбрать тур</button>
                    </coral-button>
                    <coral-button trait="ghost">
                        <button type="button">Сравнить</button>
                    </coral-button>
                </coral-button-group>
            </coral-pictorial>

            <coral-pictorial theme="light" trait="vivid" layout="alt" info-fraction="0.42">
                ${renderPictorialVisuals()}
                <h3 slot="heading">Vivid / Alt</h3>
                <p slot="body">Яркий вариант с alt-layout для проверки зеркальной композиции и кастомной ширины info-блока.</p>
                <p slot="cta">Тест кастомного info-fraction</p>
                <coral-button-group slot="actions" primary-trait="pale">
                    <coral-button primary>
                        <button type="button">Открыть предложение</button>
                    </coral-button>
                    <coral-button trait="ghost">
                        <button type="button">Сравнить</button>
                    </coral-button>
                </coral-button-group>
            </coral-pictorial>
        </div>
    </section>

    <section class="playground-section">
        <h2>Contacts</h2>
        <div class="playground-grid">
            <coral-contact theme="light">
                <coral-icon slot="icon" icon="ui--headphone--solid"></coral-icon>
                <a slot="action-link" href="tel:+74955021206">+7 (495) 502-12-06</a>
                <p slot="details">Отдел по работе с частными клиентами, вопросы по заказу и бронированию.</p>
                <coral-button slot="action-button">
                    <a href="tel:+74955021206">Позвонить</a>
                </coral-button>
            </coral-contact>

            <coral-contact-list theme="light">
                <h2 slot="heading">Контактный лист</h2>
                <coral-contact>
                    <coral-icon slot="icon" icon="ui--info--solid"></coral-icon>
                    <a slot="action-link" href="tel:+74955021206">+7 (495) 502-12-06</a>
                    <p slot="details">Частные клиенты</p>
                    <coral-button slot="action-button">
                        <a href="tel:+74955021206">Позвонить</a>
                    </coral-button>
                </coral-contact>
                <coral-contact>
                    <coral-icon slot="icon" icon="ui--headphone--solid"></coral-icon>
                    <a slot="action-link" href="mailto:support@coral.ru">support@coral.ru</a>
                    <p slot="details">Поддержка туристов 24/7</p>
                    <coral-button slot="action-button" trait="ghost">
                        <a href="mailto:support@coral.ru">Написать</a>
                    </coral-button>
                </coral-contact>
            </coral-contact-list>

            <coral-contact-generic theme="light"></coral-contact-generic>
        </div>
    </section>

    <section class="playground-section">
        <h2>Collections</h2>
        <coral-collection theme="light" overflow="scroll" layout="1 strict / 2 auto / 2 auto / 3 auto / 3 auto" pager-scale="continuous">
            <h2 slot="heading">Коллекция карточек</h2>
            <coral-pictorial trait="plain" layout="normal">
                ${renderPictorialVisuals()}
                <h3 slot="heading">Пляжный отдых</h3>
                <p slot="body">Тестируем скролл-коллекцию, pager и адаптивную сетку.</p>
                <p slot="cta">Готовые подборки</p>
                <coral-button-group slot="actions" trait="inline" primary-trait="vivid">
                    <coral-button primary><button type="button">Открыть</button></coral-button>
                </coral-button-group>
            </coral-pictorial>
            <coral-pictorial trait="plain" layout="alt">
                ${renderPictorialVisuals()}
                <h3 slot="heading">Сити-брейки</h3>
                <p slot="body">Проверяем alternate layout внутри коллекции.</p>
                <coral-button-group slot="actions" primary-trait="vivid">
                    <coral-button primary><button type="button">Смотреть</button></coral-button>
                </coral-button-group>
            </coral-pictorial>
            <coral-pictorial trait="vivid" layout="normal">
                ${renderPictorialVisuals()}
                <h3 slot="heading">Экскурсионные маршруты</h3>
                <p slot="body">Проверяем vivid-подачу в одном горизонтальном ряду.</p>
                <coral-button-group slot="actions" primary-trait="pale">
                    <coral-button primary><button type="button">Выбрать</button></coral-button>
                </coral-button-group>
            </coral-pictorial>
            <coral-pictorial trait="plain" layout="normal">
                ${renderPictorialVisuals()}
                <h3 slot="heading">Семейный отпуск</h3>
                <p slot="body">Ещё одна карточка для проверки перелистывания.</p>
                <coral-button-group slot="actions" primary-trait="vivid">
                    <coral-button primary><button type="button">Подробнее</button></coral-button>
                </coral-button-group>
            </coral-pictorial>
        </coral-collection>
    </section>

    <section class="playground-section">
        <h2>Slider</h2>
        <p class="playground-note">Новый coral-slider поверх Embla с responsive-атрибутом slides=&quot;1 / 2 / 3 / 4 / 4&quot;.</p>
        <coral-slider slides="1 / 2 / 2 / 3 / 3" gap="24px" nav="on" pager-scale="discrete" align="start">
            <coral-slide>
                <coral-pictorial trait="plain" layout="normal">
                    ${renderPictorialVisuals()}
                    <h3 slot="heading">Слайд 1</h3>
                    <p slot="body">Внутрь слайда можно класть полноценные карточки Corallium.</p>
                    <p slot="cta">Первый сценарий</p>
                    <coral-button-group slot="actions" trait="inline" primary-trait="vivid">
                        <coral-button primary><button type="button">Открыть</button></coral-button>
                    </coral-button-group>
                </coral-pictorial>
            </coral-slide>
            <coral-slide>
                <coral-pictorial trait="plain" layout="alt">
                    ${renderPictorialVisuals()}
                    <h3 slot="heading">Слайд 2</h3>
                    <p slot="body">Проверяем второй слайд и alternate layout.</p>
                    <p slot="cta">Второй сценарий</p>
                    <coral-button-group slot="actions" primary-trait="vivid">
                        <coral-button primary><button type="button">Смотреть</button></coral-button>
                    </coral-button-group>
                </coral-pictorial>
            </coral-slide>
            <coral-slide>
                <coral-pictorial trait="vivid" layout="normal">
                    ${renderPictorialVisuals()}
                    <h3 slot="heading">Слайд 3</h3>
                    <p slot="body">Проверяем vivid-вариант внутри слайдера.</p>
                    <p slot="cta">Третий сценарий</p>
                    <coral-button-group slot="actions" primary-trait="pale">
                        <coral-button primary><button type="button">Выбрать</button></coral-button>
                    </coral-button-group>
                </coral-pictorial>
            </coral-slide>
            <coral-slide>
                <coral-pictorial trait="vivid" layout="alt" info-fraction="0.42">
                    ${renderPictorialVisuals()}
                    <h3 slot="heading">Слайд 4</h3>
                    <p slot="body">Кастомная пропорция и alt-layout для четвёртого слайда.</p>
                    <p slot="cta">Четвёртый сценарий</p>
                    <coral-button-group slot="actions" primary-trait="pale">
                        <coral-button primary><button type="button">Подробнее</button></coral-button>
                    </coral-button-group>
                </coral-pictorial>
            </coral-slide>
        </coral-slider>
    </section>
`;

const existingCleanup = (globalThis as PlaygroundWindow).__coralliumPlaygroundCleanup__;
existingCleanup?.();

mount();

function isPlaygroundRoute() {
    const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
    return pathname === PLAYGROUND_PATH;
}

function mount() {
    ensureStyleTag(APP_STYLE_ID, appStyles);
    ensureStyleTag(PAGE_STYLE_ID, pageStyles);
    document.documentElement.classList.add(`${APP_ID}-active`);
    document.body.classList.add(`${APP_ID}-active`);
    const app = ensureAppRoot();
    app.innerHTML = appMarkup;
    hydrateInteractiveProps(app);
    (globalThis as PlaygroundWindow).__coralliumPlaygroundCleanup__ = () => {
        document.getElementById(APP_ID)?.remove();
        document.getElementById(APP_STYLE_ID)?.remove();
        document.getElementById(PAGE_STYLE_ID)?.remove();
        document.documentElement.classList.remove(`${APP_ID}-active`);
        document.body.classList.remove(`${APP_ID}-active`);
    };
}

function ensureAppRoot() {
    let app = document.getElementById(APP_ID);
    if (!app) {
        const host = document.getElementById(HOST_ID);
        if (!host) {
            throw new Error(`Corallium playground host #${HOST_ID} not found`);
        }
        app = document.createElement('div');
        app.id = APP_ID;
        host.replaceChildren(app);
    }
    return app;
}

function ensureStyleTag(styleId: string, content: string) {
    if (document.getElementById(styleId)) {
        return;
    }

    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = content;
    document.head.append(style);
}

function hydrateInteractiveProps(app: HTMLElement) {
    const discretePager = app.querySelector('[data-playground-pager="discrete"]') as HTMLElement & {
        itemsState?: number[];
        scrollState?: { visibleFraction: number; shiftFraction: number };
    } | null;
    if (discretePager) {
        discretePager.itemsState = [1, 0.35, 0, 0];
    }

    const continuousPager = app.querySelector('[data-playground-pager="continuous"]') as HTMLElement & {
        itemsState?: number[];
        scrollState?: { visibleFraction: number; shiftFraction: number };
    } | null;
    if (continuousPager) {
        continuousPager.scrollState = { visibleFraction: 0.4, shiftFraction: 0.25 };
    }
}

function renderBannerVisuals() {
    return [
        'phone',
        'tablet',
        'note',
        'desktop',
        'wide',
    ].flatMap((breakpoint) => (['light', 'dark'] as const).map((theme) => `
        <coral-image
            slot="visual-${breakpoint}-${theme}"
            src="https://b2ccdn.coral.ru/content/img/russia/mantera%20Resort%20Congress.png"
            geotag="Север России"
        ></coral-image>
    `)).join('');
}

function renderPictorialVisuals() {
    return [
        'phone',
        'tablet',
        'note',
        'desktop',
        'wide',
    ].map((breakpoint) => `
        <coral-image
            slot="visual-${breakpoint}"
            src="https://b2ccdn.coral.ru/content/img/russia/mantera%20Resort%20Congress.png"
            geotag="Сочи, Россия"
        ></coral-image>
    `).join('');
}
