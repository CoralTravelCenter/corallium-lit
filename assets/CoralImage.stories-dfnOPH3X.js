import{s as A}from"./iframe-wPs_igDk.js";import{c as C,a as T,t as _,u as R,r as V}from"./component-BaXitkrN.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-DYhHUdYE.js";A();const{expect:s}=__STORYBOOK_MODULE_TEST__,P={id:"coral-image",title:"Изображения и баннеры/Изображение",component:"coral-image",tags:["autodocs"],parameters:{docs:C}},l=T("coral-image",{feature:"",extraFeature:""});l.argTypes["geotag-place"].if={arg:"geotag"};l.args.hasFeatures=!1;l.argTypes["features-place"].if={arg:"hasFeatures"};const O={"start start":"Сверху слева","start end":"Сверху справа","end start":"Снизу слева","end end":"Снизу справа"};for(const e of["geotag-place","features-place"])l.argTypes[e].control={type:"select",labels:O};function H(e,o){o.geotag||e.removeAttribute("geotag-place");const a=[o.feature,o.extraFeature].filter(Boolean);a.length||e.removeAttribute("features-place");for(const u of a){const r=e.ownerDocument.createElement("coral-feature");r.slot="features",r.textContent=u,e.append(`
        `,r)}a.length&&e.append(`
    `)}const t={name:"Изображение",...l,render:(e,o)=>(R(!!(e.feature||e.extraFeature)),V(e,o,H)),play:async({canvasElement:e,canvas:o,args:a,globals:u})=>{a=_(a,u);const r=e.querySelector("coral-image");await r.updateComplete;const i=r.shadowRoot.querySelector("img");await s(i).toBeVisible(),await s(i).toHaveAttribute("alt",a.alt);const m=r.shadowRoot.querySelector('[part="geotag-label"]');a.geotag?await s(m).toHaveTextContent(a.geotag.replaceAll(" "," ")):await s(m).toBeNull();const f=r.querySelectorAll('[slot="features"]');await s([...f].map(p=>p.textContent)).toEqual([a.feature,a.extraFeature].filter(Boolean));for(const p of f)await s(p).toBeVisible();await s(o.getByText("Скопировать")).toBeVisible()}},c={tags:["!dev"],...t,name:"Геометка",args:{...t.args,geotag:"Сочи","geotag-place":"end end"}},n={tags:["!dev"],...t,name:"Характеристики отеля",args:{...t.args,hasFeatures:!0,feature:"Первая береговая линия",extraFeature:"Открытый бассейн"}},g={tags:["!dev"],...t,name:"Геометка и характеристики",args:{...n.args,geotag:"Сочи","features-place":"start end"}},k=["Example","Geotag","Features","Resort"];var d,x,y;t.parameters={...t.parameters,docs:{...(d=t.parameters)==null?void 0:d.docs,source:{originalSource:`{
    name: 'Изображение',
    ...controls,
    render: (args, context) => {
        useFeaturePlacement(Boolean(args.feature || args.extraFeature));
        return renderComponent(args, context, prepareImage);
    },
    play: async ({ canvasElement, canvas, args, globals }) => {
        args = typographyArgs(args, globals);
        const image = canvasElement.querySelector('coral-image');
        await image.updateComplete;
        const photo = image.shadowRoot.querySelector('img');
        await expect(photo).toBeVisible();
        await expect(photo).toHaveAttribute('alt', args.alt);
        const label = image.shadowRoot.querySelector('[part="geotag-label"]');
        if (args.geotag) await expect(label).toHaveTextContent(args.geotag.replaceAll('\\u00a0', ' '));
        else await expect(label).toBeNull();
        const features = image.querySelectorAll('[slot="features"]');
        await expect([...features].map(item => item.textContent)).toEqual([args.feature, args.extraFeature].filter(Boolean));
        for (const feature of features) await expect(feature).toBeVisible();
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(y=(x=t.parameters)==null?void 0:x.docs)==null?void 0:y.source}}};var w,b,F;c.parameters={...c.parameters,docs:{...(w=c.parameters)==null?void 0:w.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Геометка',
    args: { ...Example.args, geotag: 'Сочи', 'geotag-place': 'end end' },
}`,...(F=(b=c.parameters)==null?void 0:b.docs)==null?void 0:F.source}}};var h,v,B;n.parameters={...n.parameters,docs:{...(h=n.parameters)==null?void 0:h.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Характеристики отеля',
    args: { ...Example.args, hasFeatures: true, feature: 'Первая береговая линия', extraFeature: 'Открытый бассейн' },
}`,...(B=(v=n.parameters)==null?void 0:v.docs)==null?void 0:B.source}}};var E,S,q;g.parameters={...g.parameters,docs:{...(E=g.parameters)==null?void 0:E.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Геометка и характеристики',
    args: { ...Features.args, geotag: 'Сочи', 'features-place': 'start end' },
}`,...(q=(S=g.parameters)==null?void 0:S.docs)==null?void 0:q.source}}};export{t as Example,n as Features,c as Geotag,g as Resort,k as __namedExportsOrder,P as default};
