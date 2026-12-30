import{s as U}from"./iframe-C8I8eIYv.js";import{c as $,r as K,e as M,t as g,a as Y,l as j}from"./component-CjrexAI5.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-DIi7CcvB.js";U();const{expect:a,waitFor:z}=__STORYBOOK_MODULE_TEST__,ee={id:"coral-popup",title:"Всплывающие элементы/Всплывающее окно",component:"coral-popup",tags:["autodocs"],parameters:{docs:$}},I={heading:"Добавим к отелю авиабилеты?",description:"Подберите удобные даты и подходящий рейс.",src:"https://b2ccdn.coral.ru/content/only_flight-popup.webp",alt:"Путешествие самолётом",benefits:"",actionLabel:"Выбрать путешествие",actionUrl:"https://www.coral.ru/",attention:""};function D(e={}){const t=Y("coral-popup",{...I,...e});return t.argTypes.src.if={arg:"variant",eq:"default"},t.argTypes.alt.if={arg:"variant",eq:"default"},t.argTypes["close-variant"].control={type:"select",labels:{auto:"По типу окна",icon:"Крестик",text:"Кнопка «Закрыть»"}},t.argTypes.variant.control={type:"select",labels:{default:"Обычное",text:"Текстовое"}},t}function J(e,t){j(e,t);const n=e.querySelector('[slot="visual"]');t.variant==="text"||!t.src?n.remove():(n.setAttribute("src",t.src),n.alt=t.alt);const o=e.querySelector('[slot="benefit"]');o.replaceChildren();for(const r of t.benefits.split(`
`).map(l=>l.trim()).filter(Boolean)){const l=e.ownerDocument.createElement("li");l.textContent=r,o.append(l)}o.children.length||o.remove();const p=e.querySelector('[slot="attention"]');if(t.attention?p.textContent=t.attention:p.remove(),t.delay){const r=e.parentNode.querySelector("#story-travel-notice");r?(e.id="story-travel-guarded-popup",e.setAttribute("guard-selectors","#"+r.id),r.querySelector("span").textContent=t.notice):t.timeout?(e.id="story-travel-session-popup",e.setAttribute("session-timeout",t.timeout)):e.id="story-travel-auto-popup",e.setAttribute("auto-show",t.delay),e.parentNode.querySelector("[data-open-popup]").dataset.openPopup=e.id}}const s={name:"Всплывающее окно",...D(),render:(e,t)=>K(e,t,J),play:async({canvas:e,canvasElement:t,userEvent:n,args:o,globals:p})=>{var b;o=g(o,p);const r=t.querySelector("coral-popup");await n.click(e.getByRole("button",{name:"Посмотреть предложение"})),await r.updateComplete;const l=r.shadowRoot.querySelector("dialog");await a(l).toHaveAttribute("open"),await a(((b=r.querySelector('[slot="headline"]'))==null?void 0:b.textContent)??"").toBe(o.heading),await a(r.querySelectorAll("li")).toHaveLength(o.benefits.split(`
`).filter(G=>G.trim()).length);const i=l.querySelector('[part~="popup-close"]'),w=o["close-variant"]==="auto"?o.variant==="text":o["close-variant"]==="text";await a(i).toHaveAccessibleName("Закрыть"),await a(i.textContent.trim()).toBe(w?"Закрыть":""),await a(!!i.querySelector("svg")).toBe(!w),await n.click(i),await z(()=>a(l.open).toBe(!1)),await a(e.getByText("Скопировать")).toBeVisible()}},u={tags:["!dev"],...s,name:"Текстовое окно",args:{...s.args,variant:"text",label:"Документы для поездки",heading:"Где найти документы?",description:"Откройте раздел «Мои заказы» в личном кабинете и выберите поездку.",actionLabel:""}},d={tags:["!dev"],...s,name:"Преимущества предложения",args:{...s.args,heading:"Что входит в тур?",description:"Всё для отдыха у моря в одной поездке.",benefits:`Перелёт туда и обратно
Трансфер до отеля
Проживание с завтраками`,attention:"Проверьте состав услуг при выборе тура."}};function x(e){const t=D({delay:["2000","1000","5000"],...e});return t.argTypes.delay.control={type:"select",labels:{1e3:"1 секунда",2e3:"2 секунды",5e3:"5 секунд"}},t}const c={...s,...x(),name:"Автопоказ с задержкой",play:async({canvasElement:e,canvas:t,args:n,globals:o})=>{n=g(n,o);const p=e.querySelector("coral-popup");await a(p).toHaveAttribute("auto-show",n.delay),await a(t.getByRole("button",{name:"Посмотреть предложение"})).toHaveAttribute("data-open-popup",p.id),await a(t.getByText("Скопировать")).toBeVisible()}},v=x({notice:"Условия раннего бронирования обновились."}),m={...c,...v,name:"Условный автопоказ",parameters:{...v.parameters,exampleHtml:`<aside id="story-travel-notice">
    <span></span>
    <coral-button trait="pale"><button type="button">Закрыть уведомление</button></coral-button>
</aside>
${M["coral-popup"].html}`},play:async e=>{await c.play(e);const t=e.canvasElement.querySelector("coral-popup"),n=e.canvasElement.querySelector(t.guardSelectors);await a(n).toBeVisible(),await a(n.querySelector("span").textContent).toBe(g(e.args,e.globals).notice),await a(t.shadowRoot.querySelector("dialog[open]")).toBeNull()}},F=x({timeout:["10000","5000","30000","1800000"]});F.argTypes.timeout.control={type:"select",labels:{5e3:"5 секунд",1e4:"10 секунд",3e4:"30 секунд",18e5:"30 минут"}};const y={...c,...F,name:"Повторный показ",play:async e=>{await c.play(e);const t=e.canvasElement.querySelector("coral-popup");await a(t).toHaveAttribute("session-timeout",e.args.timeout),await a(e.canvas.getByText(/без действий/)).toBeVisible()}},te=["Example","Text","Benefits","AutoShow","Guarded","Session"];var S,h,f;s.parameters={...s.parameters,docs:{...(S=s.parameters)==null?void 0:S.docs,source:{originalSource:`{
    name: 'Всплывающее окно',
    ...popupControls(),
    render: (args, context) => renderComponent(args, context, preparePopup),
    play: async ({ canvas, canvasElement, userEvent, args, globals }) => {
        args = typographyArgs(args, globals);
        const popup = canvasElement.querySelector('coral-popup');
        await userEvent.click(canvas.getByRole('button', { name: 'Посмотреть предложение' }));
        await popup.updateComplete;
        const dialog = popup.shadowRoot.querySelector('dialog');
        await expect(dialog).toHaveAttribute('open');
        await expect(popup.querySelector('[slot="headline"]')?.textContent ?? '').toBe(args.heading);
        await expect(popup.querySelectorAll('li')).toHaveLength(args.benefits.split('\\n').filter(line => line.trim()).length);
        const close = dialog.querySelector('[part~="popup-close"]');
        const text = args['close-variant'] === 'auto' ? args.variant === 'text' : args['close-variant'] === 'text';
        await expect(close).toHaveAccessibleName('Закрыть');
        await expect(close.textContent.trim()).toBe(text ? 'Закрыть' : '');
        await expect(Boolean(close.querySelector('svg'))).toBe(!text);
        await userEvent.click(close);
        await waitFor(() => expect(dialog.open).toBe(false));
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(f=(h=s.parameters)==null?void 0:h.docs)==null?void 0:f.source}}};var B,q,A;u.parameters={...u.parameters,docs:{...(B=u.parameters)==null?void 0:B.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Текстовое окно',
    args: {
        ...Example.args, variant: 'text', label: 'Документы для поездки', heading: 'Где найти документы?',
        description: 'Откройте раздел «Мои заказы» в личном кабинете и выберите поездку.', actionLabel: '',
    },
}`,...(A=(q=u.parameters)==null?void 0:q.docs)==null?void 0:A.source}}};var E,C,T;d.parameters={...d.parameters,docs:{...(E=d.parameters)==null?void 0:E.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Преимущества предложения',
    args: {
        ...Example.args, heading: 'Что входит в тур?', description: 'Всё для отдыха у моря в одной поездке.',
        benefits: 'Перелёт туда и обратно\\nТрансфер до отеля\\nПроживание с завтраками',
        attention: 'Проверьте состав услуг при выборе тура.',
    },
}`,...(T=(C=d.parameters)==null?void 0:C.docs)==null?void 0:T.source}}};var H,_,R;c.parameters={...c.parameters,docs:{...(H=c.parameters)==null?void 0:H.docs,source:{originalSource:`{
    ...Example,
    ...autoControls(),
    name: 'Автопоказ с задержкой',
    play: async ({ canvasElement, canvas, args, globals }) => {
        args = typographyArgs(args, globals);
        const popup = canvasElement.querySelector('coral-popup');
        await expect(popup).toHaveAttribute('auto-show', args.delay);
        await expect(canvas.getByRole('button', { name: 'Посмотреть предложение' })).toHaveAttribute('data-open-popup', popup.id);
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(R=(_=c.parameters)==null?void 0:_.docs)==null?void 0:R.source}}};var V,L,N;m.parameters={...m.parameters,docs:{...(V=m.parameters)==null?void 0:V.docs,source:{originalSource:`{
    ...AutoShow,
    ...guarded,
    name: 'Условный автопоказ',
    parameters: {
        ...guarded.parameters,
        exampleHtml: \`<aside id="story-travel-notice">
    <span></span>
    <coral-button trait="pale"><button type="button">Закрыть уведомление</button></coral-button>
</aside>
\${examples['coral-popup'].html}\`,
    },
    play: async context => {
        await AutoShow.play(context);
        const popup = context.canvasElement.querySelector('coral-popup');
        const notice = context.canvasElement.querySelector(popup.guardSelectors);
        await expect(notice).toBeVisible();
        await expect(notice.querySelector('span').textContent).toBe(typographyArgs(context.args, context.globals).notice);
        await expect(popup.shadowRoot.querySelector('dialog[open]')).toBeNull();
    },
}`,...(N=(L=m.parameters)==null?void 0:L.docs)==null?void 0:N.source}}};var O,k,P;y.parameters={...y.parameters,docs:{...(O=y.parameters)==null?void 0:O.docs,source:{originalSource:`{
    ...AutoShow,
    ...session,
    name: 'Повторный показ',
    play: async context => {
        await AutoShow.play(context);
        const popup = context.canvasElement.querySelector('coral-popup');
        await expect(popup).toHaveAttribute('session-timeout', context.args.timeout);
        await expect(context.canvas.getByText(/без действий/)).toBeVisible();
    },
}`,...(P=(k=y.parameters)==null?void 0:k.docs)==null?void 0:P.source}}};export{c as AutoShow,d as Benefits,s as Example,m as Guarded,y as Session,u as Text,te as __namedExportsOrder,ee as default};
