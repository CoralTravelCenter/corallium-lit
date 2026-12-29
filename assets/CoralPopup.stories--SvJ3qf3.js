import{s as P}from"./iframe-wpoJpddz.js";import{c as D,r as F,e as G,a as U,k as $}from"./component-C3X7vrUA.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-BtsLTxS4.js";P();const{expect:o,waitFor:K}=__STORYBOOK_MODULE_TEST__,Q={id:"coral-popup",title:"Всплывающие элементы/Всплывающее окно",component:"coral-popup",tags:["autodocs"],parameters:{docs:D}},M={heading:"Добавим к отелю авиабилеты?",description:"Подберите удобные даты и подходящий рейс.",src:"https://b2ccdn.coral.ru/content/only_flight-popup.webp",alt:"Путешествие самолётом",benefits:"",actionLabel:"Выбрать путешествие",actionUrl:"https://www.coral.ru/",attention:""};function O(e={}){const t=U("coral-popup",{...M,...e});return t.argTypes.variant.control={type:"select",labels:{default:"Обычное",text:"Текстовое"}},t}function Y(e,t){$(e,t);const a=e.querySelector('[slot="visual"]');t.variant==="text"||!t.src?a.remove():(a.setAttribute("src",t.src),a.alt=t.alt);const n=e.querySelector('[slot="benefit"]');n.replaceChildren();for(const r of t.benefits.split(`
`).map(l=>l.trim()).filter(Boolean)){const l=e.ownerDocument.createElement("li");l.textContent=r,n.append(l)}n.children.length||n.remove();const c=e.querySelector('[slot="attention"]');if(t.attention?c.textContent=t.attention:c.remove(),t.delay){const r=e.parentNode.querySelector("#story-travel-notice");r?(e.id="story-travel-guarded-popup",e.setAttribute("guard-selectors","#"+r.id),r.querySelector("span").textContent=t.notice):t.timeout?(e.id="story-travel-session-popup",e.setAttribute("session-timeout",t.timeout)):e.id="story-travel-auto-popup",e.setAttribute("auto-show",t.delay),e.parentNode.querySelector("[data-open-popup]").dataset.openPopup=e.id}}const s={name:"Всплывающее окно",...O(),render:(e,t)=>F(e,t,Y),play:async({canvas:e,canvasElement:t,userEvent:a,args:n})=>{var l;const c=t.querySelector("coral-popup");await a.click(e.getByRole("button",{name:"Посмотреть предложение"})),await c.updateComplete;const r=c.shadowRoot.querySelector("dialog");await o(r).toHaveAttribute("open"),await o(((l=c.querySelector('[slot="headline"]'))==null?void 0:l.textContent)??"").toBe(n.heading),await o(c.querySelectorAll("li")).toHaveLength(n.benefits.split(`
`).filter(N=>N.trim()).length),await a.click(r.querySelector('[part="popup-close"]')),await K(()=>o(r.open).toBe(!1)),await o(e.getByText("Скопировать")).toBeVisible()}},i={...s,name:"Текстовое окно",args:{...s.args,variant:"text",label:"Документы для поездки",heading:"Где найти документы?",description:"Откройте раздел «Мои заказы» в личном кабинете и выберите поездку.",actionLabel:""}},u={...s,name:"Преимущества предложения",args:{...s.args,heading:"Что входит в тур?",description:"Всё для отдыха у моря в одной поездке.",benefits:`Перелёт туда и обратно
Трансфер до отеля
Проживание с завтраками`,attention:"Проверьте состав услуг при выборе тура."}};function y(e){const t=O({delay:["2000","1000","5000"],...e});return t.argTypes.delay.control={type:"select",labels:{1e3:"1 секунда",2e3:"2 секунды",5e3:"5 секунд"}},t}const p={...s,...y(),name:"Автопоказ с задержкой",play:async({canvasElement:e,canvas:t,args:a})=>{const n=e.querySelector("coral-popup");await o(n).toHaveAttribute("auto-show",a.delay),await o(t.getByRole("button",{name:"Посмотреть предложение"})).toHaveAttribute("data-open-popup",n.id),await o(t.getByText("Скопировать")).toBeVisible()}},w=y({notice:"Условия раннего бронирования обновились."}),d={...p,...w,name:"Условный автопоказ",parameters:{...w.parameters,exampleHtml:`<aside id="story-travel-notice">
    <span></span>
    <coral-button trait="pale"><button type="button">Закрыть уведомление</button></coral-button>
</aside>
${G["coral-popup"].html}`},play:async e=>{await p.play(e);const t=e.canvasElement.querySelector("coral-popup"),a=e.canvasElement.querySelector(t.guardSelectors);await o(a).toBeVisible(),await o(a.querySelector("span").textContent).toBe(e.args.notice),await o(t.shadowRoot.querySelector("dialog[open]")).toBeNull()}},k=y({timeout:["10000","5000","30000","1800000"]});k.argTypes.timeout.control={type:"select",labels:{5e3:"5 секунд",1e4:"10 секунд",3e4:"30 секунд",18e5:"30 минут"}};const m={...p,...k,name:"Повторный показ",play:async e=>{await p.play(e);const t=e.canvasElement.querySelector("coral-popup");await o(t).toHaveAttribute("session-timeout",e.args.timeout),await o(e.canvas.getByText(/без действий/)).toBeVisible()}},W=["Example","Text","Benefits","AutoShow","Guarded","Session"];var g,x,b;s.parameters={...s.parameters,docs:{...(g=s.parameters)==null?void 0:g.docs,source:{originalSource:`{
    name: 'Всплывающее окно',
    ...popupControls(),
    render: (args, context) => renderComponent(args, context, preparePopup),
    play: async ({ canvas, canvasElement, userEvent, args }) => {
        const popup = canvasElement.querySelector('coral-popup');
        await userEvent.click(canvas.getByRole('button', { name: 'Посмотреть предложение' }));
        await popup.updateComplete;
        const dialog = popup.shadowRoot.querySelector('dialog');
        await expect(dialog).toHaveAttribute('open');
        await expect(popup.querySelector('[slot="headline"]')?.textContent ?? '').toBe(args.heading);
        await expect(popup.querySelectorAll('li')).toHaveLength(args.benefits.split('\\n').filter(line => line.trim()).length);
        await userEvent.click(dialog.querySelector('[part="popup-close"]'));
        await waitFor(() => expect(dialog.open).toBe(false));
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(b=(x=s.parameters)==null?void 0:x.docs)==null?void 0:b.source}}};var S,v,h;i.parameters={...i.parameters,docs:{...(S=i.parameters)==null?void 0:S.docs,source:{originalSource:`{
    ...Example,
    name: 'Текстовое окно',
    args: {
        ...Example.args, variant: 'text', label: 'Документы для поездки', heading: 'Где найти документы?',
        description: 'Откройте раздел «Мои заказы» в личном кабинете и выберите поездку.', actionLabel: '',
    },
}`,...(h=(v=i.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};var f,B,q;u.parameters={...u.parameters,docs:{...(f=u.parameters)==null?void 0:f.docs,source:{originalSource:`{
    ...Example,
    name: 'Преимущества предложения',
    args: {
        ...Example.args, heading: 'Что входит в тур?', description: 'Всё для отдыха у моря в одной поездке.',
        benefits: 'Перелёт туда и обратно\\nТрансфер до отеля\\nПроживание с завтраками',
        attention: 'Проверьте состав услуг при выборе тура.',
    },
}`,...(q=(B=u.parameters)==null?void 0:B.docs)==null?void 0:q.source}}};var E,A,C;p.parameters={...p.parameters,docs:{...(E=p.parameters)==null?void 0:E.docs,source:{originalSource:`{
    ...Example,
    ...autoControls(),
    name: 'Автопоказ с задержкой',
    play: async ({ canvasElement, canvas, args }) => {
        const popup = canvasElement.querySelector('coral-popup');
        await expect(popup).toHaveAttribute('auto-show', args.delay);
        await expect(canvas.getByRole('button', { name: 'Посмотреть предложение' })).toHaveAttribute('data-open-popup', popup.id);
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(C=(A=p.parameters)==null?void 0:A.docs)==null?void 0:C.source}}};var T,H,_;d.parameters={...d.parameters,docs:{...(T=d.parameters)==null?void 0:T.docs,source:{originalSource:`{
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
        await expect(notice.querySelector('span').textContent).toBe(context.args.notice);
        await expect(popup.shadowRoot.querySelector('dialog[open]')).toBeNull();
    },
}`,...(_=(H=d.parameters)==null?void 0:H.docs)==null?void 0:_.source}}};var R,V,L;m.parameters={...m.parameters,docs:{...(R=m.parameters)==null?void 0:R.docs,source:{originalSource:`{
    ...AutoShow,
    ...session,
    name: 'Повторный показ',
    play: async context => {
        await AutoShow.play(context);
        const popup = context.canvasElement.querySelector('coral-popup');
        await expect(popup).toHaveAttribute('session-timeout', context.args.timeout);
        await expect(context.canvas.getByText(/без действий/)).toBeVisible();
    },
}`,...(L=(V=m.parameters)==null?void 0:V.docs)==null?void 0:L.source}}};export{p as AutoShow,u as Benefits,s as Example,d as Guarded,m as Session,i as Text,W as __namedExportsOrder,Q as default};
