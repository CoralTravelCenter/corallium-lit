import{s as q}from"./iframe-wlBBHLeI.js";import{c as E,r as C,a as S,t as k}from"./component-C8SQkIPK.js";import{e as _,b as H,c as A}from"./builder-C2mpu03k.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-Bdv5RMOH.js";import"./accordion-CQIgBEUo.js";q();const{expect:e}=__STORYBOOK_MODULE_TEST__,F={id:"coral-feature",title:"Иконки и метки/Характеристика",component:"coral-feature",tags:["autodocs"],parameters:{docs:E}},o={name:"Характеристика",...S("coral-feature",{description:"До моря пять минут пешком",symbol:["ui--seawaves--regular","ui--map--solid","ui--check--regular","ui--sunlight--regular"]}),render:C,play:async({canvasElement:t,canvas:a,args:n,globals:c})=>{n=k(n,c);const r=t.querySelector("coral-feature");await r.updateComplete,await e(r).toBeVisible(),await e(r.variant).toBe(n.variant),await e(r.querySelector("p").textContent).toBe(n.description),await e(r.querySelector("coral-icon")).toHaveAttribute("icon",n.symbol),await e(a.getByText("Скопировать")).toBeVisible()}},l={name:"Конструктор",parameters:H,args:{variant:o.args.variant,body:{answer:o.args.description},showIcon:!0,wrapSection:!0,graphic:{icon:o.args.symbol,source:"catalog",shape:"pill","back-color":"transparent","fore-color":"currentColor"}},render:_,play:async t=>{const a=await A(t);a&&(await e(a.variant).toBe(t.args.variant),await e(!!a.querySelector("coral-icon")).toBe(t.args.showIcon),await e(a.querySelector("p")).toBeInTheDocument())}},s={tags:["!dev"],...o,name:"Без подложки",args:{...o.args,variant:"plain",symbol:"ui--map--solid",description:"До центра Сочи 2 км"}},p=S("coral-feature"),i={name:"Характеристики отеля",...p,parameters:{...p.parameters,exampleHtml:`<div style="display: flex; flex-wrap: wrap; gap: 12px">
    <coral-feature>
        <coral-icon slot="icon" icon="ui--seawaves--regular" back-color="transparent" fore-color="currentColor" aria-hidden="true"></coral-icon>
        <p>Пляж в 200 м от отеля</p>
    </coral-feature>
    <coral-feature>
        <coral-icon slot="icon" icon="ui--sunlight--regular" back-color="transparent" fore-color="currentColor" aria-hidden="true"></coral-icon>
        <p>Открытый бассейн с подогревом</p>
    </coral-feature>
    <coral-feature>
        <coral-icon slot="icon" icon="ui--check--regular" back-color="transparent" fore-color="currentColor" aria-hidden="true"></coral-icon>
        <p>Завтрак входит в стоимость</p>
    </coral-feature>
</div>`},render:C,play:async({canvasElement:t,args:a,globals:n})=>{a=k(a,n);const c=t.querySelectorAll("coral-feature");await e(c).toHaveLength(3);for(const r of c)await r.updateComplete,await e(r.querySelector("p")).toBeVisible(),await e(r.variant).toBe(a.variant)}},L=["Example","Builder","Plain","Hotel"];var u,m,d;o.parameters={...o.parameters,docs:{...(u=o.parameters)==null?void 0:u.docs,source:{originalSource:`{
    name: 'Характеристика',
    ...controlsFor('coral-feature', {
        description: 'До моря пять минут пешком',
        symbol: ['ui--seawaves--regular', 'ui--map--solid', 'ui--check--regular', 'ui--sunlight--regular'],
    }),
    render: renderComponent,
    play: async ({ canvasElement, canvas, args, globals }) => {
        args = typographyArgs(args, globals);
        const feature = canvasElement.querySelector('coral-feature');
        await feature.updateComplete;
        await expect(feature).toBeVisible();
        await expect(feature.variant).toBe(args.variant);
        await expect(feature.querySelector('p').textContent).toBe(args.description);
        await expect(feature.querySelector('coral-icon')).toHaveAttribute('icon', args.symbol);
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(d=(m=o.parameters)==null?void 0:m.docs)==null?void 0:d.source}}};var g,f,y;l.parameters={...l.parameters,docs:{...(g=l.parameters)==null?void 0:g.docs,source:{originalSource:`{
    name: 'Конструктор',
    parameters: builderParameters,
    args: {
        variant: Example.args.variant,
        body: { answer: Example.args.description }, showIcon: true, wrapSection: true,
        graphic: {
            icon: Example.args.symbol, source: 'catalog', shape: 'pill', 'back-color': 'transparent', 'fore-color': 'currentColor',
        },
    },
    render: renderCard,
    play: async context => {
        const element = await checkBuilder(context);
        if (!element) return;
        await expect(element.variant).toBe(context.args.variant);
        await expect(Boolean(element.querySelector('coral-icon'))).toBe(context.args.showIcon);
        await expect(element.querySelector('p')).toBeInTheDocument();
    },
}`,...(y=(f=l.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};var w,v,x;s.parameters={...s.parameters,docs:{...(w=s.parameters)==null?void 0:w.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Без подложки',
    args: { ...Example.args, variant: 'plain', symbol: 'ui--map--solid', description: 'До центра Сочи 2 км' },
}`,...(x=(v=s.parameters)==null?void 0:v.docs)==null?void 0:x.source}}};var b,h,B;i.parameters={...i.parameters,docs:{...(b=i.parameters)==null?void 0:b.docs,source:{originalSource:`{
    name: 'Характеристики отеля',
    ...groupControls,
    parameters: {
        ...groupControls.parameters,
        exampleHtml: \`<div style="display: flex; flex-wrap: wrap; gap: 12px">
    <coral-feature>
        <coral-icon slot="icon" icon="ui--seawaves--regular" back-color="transparent" fore-color="currentColor" aria-hidden="true"></coral-icon>
        <p>Пляж в 200 м от отеля</p>
    </coral-feature>
    <coral-feature>
        <coral-icon slot="icon" icon="ui--sunlight--regular" back-color="transparent" fore-color="currentColor" aria-hidden="true"></coral-icon>
        <p>Открытый бассейн с подогревом</p>
    </coral-feature>
    <coral-feature>
        <coral-icon slot="icon" icon="ui--check--regular" back-color="transparent" fore-color="currentColor" aria-hidden="true"></coral-icon>
        <p>Завтрак входит в стоимость</p>
    </coral-feature>
</div>\`,
    },
    render: renderComponent,
    play: async ({ canvasElement, args, globals }) => {
        args = typographyArgs(args, globals);
        const features = canvasElement.querySelectorAll('coral-feature');
        await expect(features).toHaveLength(3);
        for (const feature of features) {
            await feature.updateComplete;
            await expect(feature.querySelector('p')).toBeVisible();
            await expect(feature.variant).toBe(args.variant);
        }
    },
}`,...(B=(h=i.parameters)==null?void 0:h.docs)==null?void 0:B.source}}};export{l as Builder,o as Example,i as Hotel,s as Plain,L as __namedExportsOrder,F as default};
