import{s as H}from"./iframe-9-cS0r6I.js";import{c as k,r as q,a as _}from"./component-CUh_AbfZ.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-EkJKCwN-.js";H();const{expect:a}=__STORYBOOK_MODULE_TEST__,L={id:"coral-benefit",title:"Иконки и метки/Преимущество",component:"coral-benefit",tags:["autodocs"],parameters:{docs:k}},t={name:"Преимущество",..._("coral-benefit",{heading:"Всё для семейного отдыха",description:"Детский клуб, бассейн и удобный выход на пляж.",symbol:["ui--check--regular","ui--seawaves--regular","ui--calendar--regular","ui--map--solid"]}),render:q,play:async({canvasElement:l,canvas:r,args:n})=>{const e=l.querySelector("coral-benefit");await e.updateComplete,await a(e).toBeVisible(),await a(e.variant).toBe(n.variant),await a(e.layout).toBe(n.layout),await a(e.querySelector("h3").textContent).toBe(n.heading),await a(e.querySelector("p").textContent).toBe(n.description),await a(e.querySelector("coral-icon")).toHaveAttribute("icon",n.symbol),await a(r.getByText("Скопировать")).toBeVisible()}},o={...t,name:"Акцентная подложка",args:{...t.args,variant:"accent",symbol:"ui--calendar--regular",heading:"Поздний выезд",description:"В день отъезда номер остаётся за вами до 18:00."}},i={...t,name:"Нейтральная подложка",args:{...t.args,variant:"white",symbol:"ui--seawaves--regular",heading:"Собственный пляж",description:"Шезлонги, зонтики и полотенца для гостей отеля бесплатны."}},c={...t,name:"Иконка рядом с заголовком",args:{...t.args,layout:"header"}},p=_("coral-benefit"),s={name:"Преимущества тура",...p,parameters:{...p.parameters,exampleHtml:`<div style="display: grid; gap: 16px">
    <coral-benefit>
        <coral-icon slot="icon" icon="ui--map--solid" aria-hidden="true"></coral-icon>
        <h3 slot="headline">Трансфер до отеля</h3>
        <p>Водитель встретит вас в аэропорту и отвезёт прямо в отель.</p>
    </coral-benefit>
    <coral-benefit>
        <coral-icon slot="icon" icon="ui--check--regular" aria-hidden="true"></coral-icon>
        <h3 slot="headline">Экскурсия включена</h3>
        <p>На второй день гид проведёт прогулку по старому городу.</p>
    </coral-benefit>
</div>`},render:q,play:async({canvasElement:l,args:r})=>{const n=l.querySelectorAll("coral-benefit");await a(n).toHaveLength(2);for(const e of n)await e.updateComplete,await a(e.querySelector("h3")).toBeVisible(),await a(e.variant).toBe(r.variant),await a(e.layout).toBe(r.layout)}},D=["Example","Accent","White","Header","Package"];var u,d,m;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
    name: 'Преимущество',
    ...controlsFor('coral-benefit', {
        heading: 'Всё для семейного отдыха',
        description: 'Детский клуб, бассейн и удобный выход на пляж.',
        symbol: ['ui--check--regular', 'ui--seawaves--regular', 'ui--calendar--regular', 'ui--map--solid'],
    }),
    render: renderComponent,
    play: async ({ canvasElement, canvas, args }) => {
        const benefit = canvasElement.querySelector('coral-benefit');
        await benefit.updateComplete;
        await expect(benefit).toBeVisible();
        await expect(benefit.variant).toBe(args.variant);
        await expect(benefit.layout).toBe(args.layout);
        await expect(benefit.querySelector('h3').textContent).toBe(args.heading);
        await expect(benefit.querySelector('p').textContent).toBe(args.description);
        await expect(benefit.querySelector('coral-icon')).toHaveAttribute('icon', args.symbol);
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(m=(d=t.parameters)==null?void 0:d.docs)==null?void 0:m.source}}};var g,b,f;o.parameters={...o.parameters,docs:{...(g=o.parameters)==null?void 0:g.docs,source:{originalSource:`{
    ...Example,
    name: 'Акцентная подложка',
    args: {
        ...Example.args, variant: 'accent', symbol: 'ui--calendar--regular',
        heading: 'Поздний выезд', description: 'В день отъезда номер остаётся за вами до 18:00.',
    },
}`,...(f=(b=o.parameters)==null?void 0:b.docs)==null?void 0:f.source}}};var y,h,w;i.parameters={...i.parameters,docs:{...(y=i.parameters)==null?void 0:y.docs,source:{originalSource:`{
    ...Example,
    name: 'Нейтральная подложка',
    args: {
        ...Example.args, variant: 'white', symbol: 'ui--seawaves--regular',
        heading: 'Собственный пляж', description: 'Шезлонги, зонтики и полотенца для гостей отеля бесплатны.',
    },
}`,...(w=(h=i.parameters)==null?void 0:h.docs)==null?void 0:w.source}}};var x,v,B;c.parameters={...c.parameters,docs:{...(x=c.parameters)==null?void 0:x.docs,source:{originalSource:`{
    ...Example,
    name: 'Иконка рядом с заголовком',
    args: { ...Example.args, layout: 'header' },
}`,...(B=(v=c.parameters)==null?void 0:v.docs)==null?void 0:B.source}}};var S,C,E;s.parameters={...s.parameters,docs:{...(S=s.parameters)==null?void 0:S.docs,source:{originalSource:`{
    name: 'Преимущества тура',
    ...groupControls,
    parameters: {
        ...groupControls.parameters,
        exampleHtml: \`<div style="display: grid; gap: 16px">
    <coral-benefit>
        <coral-icon slot="icon" icon="ui--map--solid" aria-hidden="true"></coral-icon>
        <h3 slot="headline">Трансфер до отеля</h3>
        <p>Водитель встретит вас в аэропорту и отвезёт прямо в отель.</p>
    </coral-benefit>
    <coral-benefit>
        <coral-icon slot="icon" icon="ui--check--regular" aria-hidden="true"></coral-icon>
        <h3 slot="headline">Экскурсия включена</h3>
        <p>На второй день гид проведёт прогулку по старому городу.</p>
    </coral-benefit>
</div>\`,
    },
    render: renderComponent,
    play: async ({ canvasElement, args }) => {
        const benefits = canvasElement.querySelectorAll('coral-benefit');
        await expect(benefits).toHaveLength(2);
        for (const benefit of benefits) {
            await benefit.updateComplete;
            await expect(benefit.querySelector('h3')).toBeVisible();
            await expect(benefit.variant).toBe(args.variant);
            await expect(benefit.layout).toBe(args.layout);
        }
    },
}`,...(E=(C=s.parameters)==null?void 0:C.docs)==null?void 0:E.source}}};export{o as Accent,t as Example,c as Header,s as Package,i as White,D as __namedExportsOrder,L as default};
