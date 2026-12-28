import{s as E}from"./iframe-CxOZGrv9.js";import{c as q,r as v,a as A,h as T}from"./component-DEePGX-l.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-BvSSITb4.js";E();const{expect:i,waitFor:I}=__STORYBOOK_MODULE_TEST__,O={id:"coral-aside",title:"Всплывающие элементы/Боковая панель",component:"coral-aside",tags:["autodocs"],parameters:{docs:q}},R=A("coral-aside",{triggerText:"Туры",triggerImage:"",heading:"Время планировать отдых",description:"Откройте подборку отелей для следующего путешествия.",src:"https://b2ccdn.coral.ru/content/onl-widget.webp",alt:"Иллюстрация предложения об отдыхе",actionLabel:"Выбрать отель",actionUrl:"https://www.coral.ru/"});function _(r,e){T(r,e);const o=r.querySelector('[slot="trigger"]');if(o.textContent=e.triggerText,e.triggerImage){const t=r.ownerDocument.createElement("img");t.slot="trigger-image",t.src=e.triggerImage,t.alt="",o.before(t,`
    `)}const s=r.querySelector('[slot="visual"]');e.src?(s.src=e.src,s.alt=e.alt):s.remove()}const a={name:"Боковая панель",...R,render:(r,e)=>v(r,e,_),play:async({canvasElement:r,canvas:e,userEvent:o,args:s})=>{var l;const t=r.querySelector("coral-aside");await t.updateComplete;const c=t.shadowRoot.querySelector('[part="trigger"]');await i(((l=t.querySelector('[slot="trigger-image"]'))==null?void 0:l.getAttribute("src"))??"").toBe(s.triggerImage),await o.click(c),await i(c).toHaveAttribute("aria-expanded","true");const g=t.shadowRoot.querySelector("coral-popup");if(g){await g.updateComplete;const d=g.shadowRoot.querySelector("dialog");await i(d).toHaveAttribute("open"),await o.click(d.querySelector('[part="popup-close"]'))}else await i(t.shadowRoot.querySelector("aside")).toHaveAttribute("aria-hidden","false"),c.focus(),await o.keyboard("{Escape}");await I(()=>i(c).toHaveAttribute("aria-expanded","false")),await i(e.getByText("Скопировать")).toBeVisible()}},n={...a,name:"Кнопка с картинкой",args:{...a.args,triggerImage:a.args.src,triggerText:"Акция"}},p={...a,name:"Без кнопки действия",args:{...a.args,triggerText:"Совет",label:"Совет для поездки",heading:"Перед вылетом",description:"Проверьте время вылета и терминал в маршрутной квитанции.",actionLabel:""}},L=["Example","ImageTrigger","WithoutAction"];var u,m,w;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`{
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
}`,...(w=(m=a.parameters)==null?void 0:m.docs)==null?void 0:w.source}}};var x,y,b;n.parameters={...n.parameters,docs:{...(x=n.parameters)==null?void 0:x.docs,source:{originalSource:`{
    ...Example,
    name: 'Кнопка с картинкой',
    args: { ...Example.args, triggerImage: Example.args.src, triggerText: 'Акция' },
}`,...(b=(y=n.parameters)==null?void 0:y.docs)==null?void 0:b.source}}};var S,h,f;p.parameters={...p.parameters,docs:{...(S=p.parameters)==null?void 0:S.docs,source:{originalSource:`{
    ...Example,
    name: 'Без кнопки действия',
    args: {
        ...Example.args, triggerText: 'Совет', label: 'Совет для поездки', heading: 'Перед вылетом',
        description: 'Проверьте время вылета и терминал в маршрутной квитанции.', actionLabel: '',
    },
}`,...(f=(h=p.parameters)==null?void 0:h.docs)==null?void 0:f.source}}};export{a as Example,n as ImageTrigger,p as WithoutAction,L as __namedExportsOrder,O as default};
