import{s as E}from"./iframe-Birru2XV.js";import{c as q,r as A,a as T,l as I}from"./component-Hj-AvF3C.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-CT7Jq1Mm.js";E();const{expect:s,waitFor:R}=__STORYBOOK_MODULE_TEST__,O={id:"coral-aside",title:"Всплывающие элементы/Боковая панель",component:"coral-aside",tags:["autodocs"],parameters:{docs:q}},h=T("coral-aside",{triggerText:"Туры",triggerImage:"",heading:"Время планировать отдых",description:"Откройте подборку отелей для следующего путешествия.",src:"https://b2ccdn.coral.ru/content/onl-widget.webp",alt:"Иллюстрация предложения об отдыхе",actionLabel:"Выбрать отель",actionUrl:"https://www.coral.ru/"});h.argTypes.alt.if={arg:"src"};function _(r,e){I(r,e);const o=r.querySelector('[slot="trigger"]');if(o.textContent=e.triggerText,e.triggerImage){const t=r.ownerDocument.createElement("img");t.slot="trigger-image",t.src=e.triggerImage,t.alt="",o.before(t,`
    `)}const i=r.querySelector('[slot="visual"]');e.src?(i.src=e.src,i.alt=e.alt):i.remove()}const a={name:"Боковая панель",...h,render:(r,e)=>A(r,e,_),play:async({canvasElement:r,canvas:e,userEvent:o,args:i})=>{var l;const t=r.querySelector("coral-aside");await t.updateComplete;const n=t.shadowRoot.querySelector('[part="trigger"]');await s(((l=t.querySelector('[slot="trigger-image"]'))==null?void 0:l.getAttribute("src"))??"").toBe(i.triggerImage),await o.click(n),await s(n).toHaveAttribute("aria-expanded","true");const p=t.shadowRoot.querySelector("coral-popup");if(p){await p.updateComplete;const d=p.shadowRoot.querySelector("dialog");await s(d).toHaveAttribute("open"),await o.click(d.querySelector('[part="popup-close"]'))}else await s(t.shadowRoot.querySelector("aside")).toHaveAttribute("aria-hidden","false"),n.focus(),await o.keyboard("{Escape}");await R(()=>s(n).toHaveAttribute("aria-expanded","false")),await s(e.getByText("Скопировать")).toBeVisible()}},c={tags:["!dev"],...a,name:"Кнопка с картинкой",args:{...a.args,triggerImage:a.args.src,triggerText:"Акция"}},g={tags:["!dev"],...a,name:"Без кнопки действия",args:{...a.args,triggerText:"Совет",label:"Совет для поездки",heading:"Перед вылетом",description:"Проверьте время вылета и терминал в маршрутной квитанции.",actionLabel:""}},L=["Example","ImageTrigger","WithoutAction"];var u,m,w;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`{
    name: 'Боковая панель',
    ...controls,
    render: (args, context) => renderComponent(args, context, prepareAside),
    play: async ({ canvasElement, canvas, userEvent, args }) => {
        const aside = canvasElement.querySelector('coral-aside');
        await aside.updateComplete;
        const trigger = aside.shadowRoot.querySelector('[part="trigger"]');
        await expect(aside.querySelector('[slot="trigger-image"]')?.getAttribute('src') ?? '').toBe(args.triggerImage);
        await userEvent.click(trigger);
        await expect(trigger).toHaveAttribute('aria-expanded', 'true');
        const popup = aside.shadowRoot.querySelector('coral-popup');
        if (popup) {
            await popup.updateComplete;
            const dialog = popup.shadowRoot.querySelector('dialog');
            await expect(dialog).toHaveAttribute('open');
            await userEvent.click(dialog.querySelector('[part="popup-close"]'));
        } else {
            await expect(aside.shadowRoot.querySelector('aside')).toHaveAttribute('aria-hidden', 'false');
            trigger.focus();
            await userEvent.keyboard('{Escape}');
        }
        await waitFor(() => expect(trigger).toHaveAttribute('aria-expanded', 'false'));
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(w=(m=a.parameters)==null?void 0:m.docs)==null?void 0:w.source}}};var x,y,b;c.parameters={...c.parameters,docs:{...(x=c.parameters)==null?void 0:x.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Кнопка с картинкой',
    args: { ...Example.args, triggerImage: Example.args.src, triggerText: 'Акция' },
}`,...(b=(y=c.parameters)==null?void 0:y.docs)==null?void 0:b.source}}};var S,v,f;g.parameters={...g.parameters,docs:{...(S=g.parameters)==null?void 0:S.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Без кнопки действия',
    args: {
        ...Example.args, triggerText: 'Совет', label: 'Совет для поездки', heading: 'Перед вылетом',
        description: 'Проверьте время вылета и терминал в маршрутной квитанции.', actionLabel: '',
    },
}`,...(f=(v=g.parameters)==null?void 0:v.docs)==null?void 0:f.source}}};export{a as Example,c as ImageTrigger,g as WithoutAction,L as __namedExportsOrder,O as default};
