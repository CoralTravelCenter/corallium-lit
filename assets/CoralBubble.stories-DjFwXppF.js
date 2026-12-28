import{s as B}from"./iframe-CxOZGrv9.js";import{c as q,r as f,a as E}from"./component-DEePGX-l.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-BvSSITb4.js";B();const{expect:a}=__STORYBOOK_MODULE_TEST__,V={id:"coral-bubble",title:"Всплывающие элементы/Плавающая кнопка",component:"coral-bubble",tags:["autodocs"],parameters:{docs:q}},S=E("coral-bubble",{symbol:"☀",text:"Пора на море"});function _(e,t){e.querySelector('[slot="text"]').textContent=t.text,e.querySelector('[slot="icon"]').textContent=t.symbol;const n=t["redirect-to"];if((!URL.canParse(n)||new URL(n).protocol!=="https:")&&e.removeAttribute("redirect-to"),!e.hasAttribute("redirect-to")){e.id="story-travel-bubble";const r=e.ownerDocument.createElement("p");r.id="story-travel-details",r.hidden=!0,r.textContent=t.message??"Подберите даты поездки и количество гостей.",e.after(`
    `,r)}}const o={name:"Плавающая кнопка",...S,render:(e,t)=>f(e,t,_),play:async({canvasElement:e,canvas:t,userEvent:n,args:r})=>{const l=e.querySelector("coral-bubble");await l.updateComplete;const s=l.shadowRoot.querySelector('[part~="trigger"]');if(await a(s).toBeVisible(),await a(l.querySelector('[slot="text"]').textContent).toBe(r.text),l.hasAttribute("redirect-to"))await a(s).toHaveAttribute("href",r["redirect-to"]),await a(s).toHaveAttribute("target","_blank");else{const p=e.querySelector("#story-travel-details");await n.click(s),await a(p).toBeVisible(),await n.click(s),await a(p).not.toBeVisible()}await a(t.getByText("Скопировать")).toBeVisible()}},b=E("coral-bubble",{symbol:"?",text:"Что взять с собой?",message:"Возьмите паспорт, билеты и ваучер на заселение."});b.argTypes["redirect-to"].table={disable:!0};const i={...o,...b,name:"Кнопка с обработчиком",args:{...b.args,"redirect-to":"",label:"Что взять с собой?"}},c={...o,name:"Перенос в другой контейнер",parameters:{...S.parameters,exampleHtml:`<coral-bubble teleport-to="#travel-header"><span slot="icon"></span><span slot="text"></span></coral-bubble>
<div id="travel-header" style="container: coral-bubble-header / inline-size">
    <strong>Предложения для отдыха</strong>
</div>`},play:async e=>{await o.play(e);const t=e.canvasElement.querySelector("coral-bubble");await a(t.parentElement).toHaveAttribute("id","travel-header")}},k=["Example","WithHandler","Teleport"];var d,u,m;o.parameters={...o.parameters,docs:{...(d=o.parameters)==null?void 0:d.docs,source:{originalSource:`{
    name: 'Плавающая кнопка',
    ...controls,
    render: (args, context) => renderComponent(args, context, prepareBubble),
    play: async ({ canvasElement, canvas, userEvent, args }) => {
        const bubble = canvasElement.querySelector('coral-bubble');
        await bubble.updateComplete;
        const trigger = bubble.shadowRoot.querySelector('[part~="trigger"]');
        await expect(trigger).toBeVisible();
        await expect(bubble.querySelector('[slot="text"]').textContent).toBe(args.text);
        if (bubble.hasAttribute('redirect-to')) {
            await expect(trigger).toHaveAttribute('href', args['redirect-to']);
            await expect(trigger).toHaveAttribute('target', '_blank');
        } else {
            const details = canvasElement.querySelector('#story-travel-details');
            await userEvent.click(trigger);
            await expect(details).toBeVisible();
            await userEvent.click(trigger);
            await expect(details).not.toBeVisible();
        }
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(m=(u=o.parameters)==null?void 0:u.docs)==null?void 0:m.source}}};var x,g,y;i.parameters={...i.parameters,docs:{...(x=i.parameters)==null?void 0:x.docs,source:{originalSource:`{
    ...Example,
    ...action,
    name: 'Кнопка с обработчиком',
    args: { ...action.args, 'redirect-to': '', label: 'Что взять с собой?' },
}`,...(y=(g=i.parameters)==null?void 0:g.docs)==null?void 0:y.source}}};var v,w,h;c.parameters={...c.parameters,docs:{...(v=c.parameters)==null?void 0:v.docs,source:{originalSource:`{
    ...Example,
    name: 'Перенос в другой контейнер',
    parameters: {
        ...controls.parameters,
        exampleHtml: \`<coral-bubble teleport-to="#travel-header"><span slot="icon"></span><span slot="text"></span></coral-bubble>
<div id="travel-header" style="container: coral-bubble-header / inline-size">
    <strong>Предложения для отдыха</strong>
</div>\`,
    },
    play: async context => {
        await Example.play(context);
        const bubble = context.canvasElement.querySelector('coral-bubble');
        await expect(bubble.parentElement).toHaveAttribute('id', 'travel-header');
    },
}`,...(h=(w=c.parameters)==null?void 0:w.docs)==null?void 0:h.source}}};export{o as Example,c as Teleport,i as WithHandler,k as __namedExportsOrder,V as default};
