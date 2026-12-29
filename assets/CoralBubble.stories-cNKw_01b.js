import{s as q}from"./iframe-wlBBHLeI.js";import{c as A,r as f,a as E,t as _}from"./component-C8SQkIPK.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-Bdv5RMOH.js";q();const{expect:r}=__STORYBOOK_MODULE_TEST__,O={id:"coral-bubble",title:"Всплывающие элементы/Плавающая кнопка",component:"coral-bubble",tags:["autodocs"],parameters:{docs:A}},S=E("coral-bubble",{symbol:"☀",text:"Пора на море"});function C(e,t){e.querySelector('[slot="text"]').textContent=t.text,e.querySelector('[slot="icon"]').textContent=t.symbol;const n=t["redirect-to"];if((!URL.canParse(n)||new URL(n).protocol!=="https:")&&e.removeAttribute("redirect-to"),!e.hasAttribute("redirect-to")){e.id="story-travel-bubble";const a=e.ownerDocument.createElement("p");a.id="story-travel-details",a.hidden=!0,a.textContent=t.message??"Подберите даты поездки и количество гостей.",e.after(`
    `,a)}}const o={name:"Плавающая кнопка",...S,render:(e,t)=>f(e,t,C),play:async({canvasElement:e,canvas:t,userEvent:n,args:a,globals:B})=>{a=_(a,B);const l=e.querySelector("coral-bubble");await l.updateComplete;const s=l.shadowRoot.querySelector('[part~="trigger"]');if(await r(s).toBeVisible(),await r(l.querySelector('[slot="text"]').textContent).toBe(a.text),l.hasAttribute("redirect-to"))await r(s).toHaveAttribute("href",a["redirect-to"]),await r(s).toHaveAttribute("target","_blank");else{const p=e.querySelector("#story-travel-details");await n.click(s),await r(p).toBeVisible(),await n.click(s),await r(p).not.toBeVisible()}await r(t.getByText("Скопировать")).toBeVisible()}},b=E("coral-bubble",{symbol:"?",text:"Что взять с собой?",message:"Возьмите паспорт, билеты и ваучер на заселение."});b.argTypes["redirect-to"].table={disable:!0};const i={...o,...b,name:"Кнопка с обработчиком",args:{...b.args,"redirect-to":"",label:"Что взять с собой?"}},c={...o,name:"Перенос в другой контейнер",parameters:{...S.parameters,exampleHtml:`<coral-bubble teleport-to="#travel-header"><span slot="icon"></span><span slot="text"></span></coral-bubble>
<div id="travel-header" style="container: coral-bubble-header / inline-size">
    <strong>Предложения для отдыха</strong>
</div>`},play:async e=>{await o.play(e);const t=e.canvasElement.querySelector("coral-bubble");await r(t.parentElement).toHaveAttribute("id","travel-header")}},R=["Example","WithHandler","Teleport"];var d,u,m;o.parameters={...o.parameters,docs:{...(d=o.parameters)==null?void 0:d.docs,source:{originalSource:`{
    name: 'Плавающая кнопка',
    ...controls,
    render: (args, context) => renderComponent(args, context, prepareBubble),
    play: async ({ canvasElement, canvas, userEvent, args, globals }) => {
        args = typographyArgs(args, globals);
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
}`,...(m=(u=o.parameters)==null?void 0:u.docs)==null?void 0:m.source}}};var g,x,y;i.parameters={...i.parameters,docs:{...(g=i.parameters)==null?void 0:g.docs,source:{originalSource:`{
    ...Example,
    ...action,
    name: 'Кнопка с обработчиком',
    args: { ...action.args, 'redirect-to': '', label: 'Что взять с собой?' },
}`,...(y=(x=i.parameters)==null?void 0:x.docs)==null?void 0:y.source}}};var v,w,h;c.parameters={...c.parameters,docs:{...(v=c.parameters)==null?void 0:v.docs,source:{originalSource:`{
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
}`,...(h=(w=c.parameters)==null?void 0:w.docs)==null?void 0:h.source}}};export{o as Example,c as Teleport,i as WithHandler,R as __namedExportsOrder,O as default};
