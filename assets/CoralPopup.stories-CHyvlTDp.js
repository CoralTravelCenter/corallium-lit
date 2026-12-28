import{s as C}from"./iframe-CqUEYXnb.js";import{c as T,r as _,a as H,g as R}from"./component-C4G8BAbZ.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-CUZia6Kz.js";C();const{expect:r,waitFor:L}=__STORYBOOK_MODULE_TEST__,U={id:"coral-popup",title:"Всплывающие элементы/Всплывающее окно",component:"coral-popup",tags:["autodocs"],parameters:{docs:T}},O={heading:"Добавим к отелю авиабилеты?",description:"Подберите удобные даты и подходящий рейс.",src:"https://b2ccdn.coral.ru/content/only_flight-popup.webp",alt:"Путешествие самолётом",benefits:"",actionLabel:"Выбрать путешествие",actionUrl:"https://www.coral.ru/",attention:""};function E(t={}){const e=H("coral-popup",{...O,...t});return e.argTypes.variant.control={type:"select",labels:{default:"Обычное",text:"Текстовое"}},e}function k(t,e){R(t,e);const n=t.querySelector('[slot="visual"]');e.variant==="text"||!e.src?n.remove():(n.setAttribute("src",e.src),n.alt=e.alt);const a=t.querySelector('[slot="benefit"]');a.replaceChildren();for(const i of e.benefits.split(`
`).map(s=>s.trim()).filter(Boolean)){const s=t.ownerDocument.createElement("li");s.textContent=i,a.append(s)}a.children.length||a.remove();const p=t.querySelector('[slot="attention"]');e.attention?p.textContent=e.attention:p.remove(),e.delay&&(t.id="story-travel-auto-popup",t.setAttribute("auto-show",e.delay),t.parentNode.querySelector("[data-open-popup]").dataset.openPopup=t.id)}const o={name:"Всплывающее окно",...E(),render:(t,e)=>_(t,e,k),play:async({canvas:t,canvasElement:e,userEvent:n,args:a})=>{var s;const p=e.querySelector("coral-popup");await n.click(t.getByRole("button",{name:"Посмотреть предложение"})),await p.updateComplete;const i=p.shadowRoot.querySelector("dialog");await r(i).toHaveAttribute("open"),await r(((s=p.querySelector('[slot="headline"]'))==null?void 0:s.textContent)??"").toBe(a.heading),await r(p.querySelectorAll("li")).toHaveLength(a.benefits.split(`
`).filter(A=>A.trim()).length),await n.click(i.querySelector('[part="popup-close"]')),await L(()=>r(i.open).toBe(!1)),await r(t.getByText("Скопировать")).toBeVisible()}},l={...o,name:"Текстовое окно",args:{...o.args,variant:"text",label:"Документы для поездки",heading:"Где найти документы?",description:"Откройте раздел «Мои заказы» в личном кабинете и выберите поездку.",actionLabel:""}},c={...o,name:"Преимущества предложения",args:{...o.args,heading:"Что входит в тур?",description:"Всё для отдыха у моря в одной поездке.",benefits:`Перелёт туда и обратно
Трансфер до отеля
Проживание с завтраками`,attention:"Проверьте состав услуг при выборе тура."}},q=E({delay:["2000","1000","5000"]});q.argTypes.delay.control={type:"select",labels:{1e3:"1 секунда",2e3:"2 секунды",5e3:"5 секунд"}};const u={...o,...q,name:"Автопоказ с задержкой",play:async({canvasElement:t,canvas:e,args:n})=>{const a=t.querySelector("coral-popup");await r(a).toHaveAttribute("auto-show",n.delay),await r(e.getByRole("button",{name:"Посмотреть предложение"})).toHaveAttribute("data-open-popup",a.id),await r(e.getByText("Скопировать")).toBeVisible()}},K=["Example","Text","Benefits","AutoShow"];var d,m,y;o.parameters={...o.parameters,docs:{...(d=o.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
}`,...(y=(m=o.parameters)==null?void 0:m.docs)==null?void 0:y.source}}};var g,w,x;l.parameters={...l.parameters,docs:{...(g=l.parameters)==null?void 0:g.docs,source:{originalSource:`{
    ...Example,
    name: 'Текстовое окно',
    args: {
        ...Example.args, variant: 'text', label: 'Документы для поездки', heading: 'Где найти документы?',
        description: 'Откройте раздел «Мои заказы» в личном кабинете и выберите поездку.', actionLabel: '',
    },
}`,...(x=(w=l.parameters)==null?void 0:w.docs)==null?void 0:x.source}}};var b,f,h;c.parameters={...c.parameters,docs:{...(b=c.parameters)==null?void 0:b.docs,source:{originalSource:`{
    ...Example,
    name: 'Преимущества предложения',
    args: {
        ...Example.args, heading: 'Что входит в тур?', description: 'Всё для отдыха у моря в одной поездке.',
        benefits: 'Перелёт туда и обратно\\nТрансфер до отеля\\nПроживание с завтраками',
        attention: 'Проверьте состав услуг при выборе тура.',
    },
}`,...(h=(f=c.parameters)==null?void 0:f.docs)==null?void 0:h.source}}};var v,S,B;u.parameters={...u.parameters,docs:{...(v=u.parameters)==null?void 0:v.docs,source:{originalSource:`{
    ...Example,
    ...automatic,
    name: 'Автопоказ с задержкой',
    play: async ({ canvasElement, canvas, args }) => {
        const popup = canvasElement.querySelector('coral-popup');
        await expect(popup).toHaveAttribute('auto-show', args.delay);
        await expect(canvas.getByRole('button', { name: 'Посмотреть предложение' })).toHaveAttribute('data-open-popup', popup.id);
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(B=(S=u.parameters)==null?void 0:S.docs)==null?void 0:B.source}}};export{u as AutoShow,c as Benefits,o as Example,l as Text,K as __namedExportsOrder,U as default};
