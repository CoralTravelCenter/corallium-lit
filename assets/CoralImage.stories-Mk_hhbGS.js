import{s as C}from"./iframe-CzVUWUwz.js";import{c as F,r as _,a as T}from"./component-CB6SIJh8.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-DTw3pji1.js";C();const{expect:o}=__STORYBOOK_MODULE_TEST__,I={id:"coral-image",title:"Изображения и баннеры/Изображение",component:"coral-image",tags:["autodocs"],parameters:{docs:F}},v=T("coral-image",{feature:"",extraFeature:""}),R={"start start":"Сверху слева","start end":"Сверху справа","end start":"Снизу слева","end end":"Снизу справа"};for(const e of["geotag-place","features-place"])v.argTypes[e].control={type:"select",labels:R};function A(e,r){r.geotag||e.removeAttribute("geotag-place");const t=[r.feature,r.extraFeature].filter(Boolean);t.length||e.removeAttribute("features-place");for(const s of t){const n=e.ownerDocument.createElement("coral-feature");n.slot="features",n.textContent=s,e.append(`
        `,n)}t.length&&e.append(`
    `)}const a={name:"Изображение",...v,render:(e,r)=>_(e,r,A),play:async({canvasElement:e,canvas:r,args:t})=>{const s=e.querySelector("coral-image");await s.updateComplete;const n=s.shadowRoot.querySelector("img");await o(n).toBeVisible(),await o(n).toHaveAttribute("alt",t.alt);const i=s.shadowRoot.querySelector('[part="geotag-label"]');t.geotag?await o(i).toHaveTextContent(t.geotag):await o(i).toBeNull();const m=s.querySelectorAll('[slot="features"]');await o([...m].map(g=>g.textContent)).toEqual([t.feature,t.extraFeature].filter(Boolean));for(const g of m)await o(g).toBeVisible();await o(r.getByText("Скопировать")).toBeVisible()}},l={...a,name:"Геометка",args:{...a.args,geotag:"Сочи","geotag-place":"end end"}},c={...a,name:"Характеристики отеля",args:{...a.args,feature:"Первая береговая линия",extraFeature:"Открытый бассейн"}},p={...a,name:"Геометка и характеристики",args:{...c.args,geotag:"Сочи","features-place":"start end"}},G=["Example","Geotag","Features","Resort"];var u,f,d;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`{
    name: 'Изображение',
    ...controls,
    render: (args, context) => renderComponent(args, context, prepareImage),
    play: async ({ canvasElement, canvas, args }) => {
        const image = canvasElement.querySelector('coral-image');
        await image.updateComplete;
        const photo = image.shadowRoot.querySelector('img');
        await expect(photo).toBeVisible();
        await expect(photo).toHaveAttribute('alt', args.alt);
        const label = image.shadowRoot.querySelector('[part="geotag-label"]');
        if (args.geotag) await expect(label).toHaveTextContent(args.geotag);
        else await expect(label).toBeNull();
        const features = image.querySelectorAll('[slot="features"]');
        await expect([...features].map(item => item.textContent)).toEqual([args.feature, args.extraFeature].filter(Boolean));
        for (const feature of features) await expect(feature).toBeVisible();
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(d=(f=a.parameters)==null?void 0:f.docs)==null?void 0:d.source}}};var x,w,b;l.parameters={...l.parameters,docs:{...(x=l.parameters)==null?void 0:x.docs,source:{originalSource:`{
    ...Example,
    name: 'Геометка',
    args: { ...Example.args, geotag: 'Сочи', 'geotag-place': 'end end' },
}`,...(b=(w=l.parameters)==null?void 0:w.docs)==null?void 0:b.source}}};var y,E,B;c.parameters={...c.parameters,docs:{...(y=c.parameters)==null?void 0:y.docs,source:{originalSource:`{
    ...Example,
    name: 'Характеристики отеля',
    args: { ...Example.args, feature: 'Первая береговая линия', extraFeature: 'Открытый бассейн' },
}`,...(B=(E=c.parameters)==null?void 0:E.docs)==null?void 0:B.source}}};var S,h,q;p.parameters={...p.parameters,docs:{...(S=p.parameters)==null?void 0:S.docs,source:{originalSource:`{
    ...Example,
    name: 'Геометка и характеристики',
    args: { ...Features.args, geotag: 'Сочи', 'features-place': 'start end' },
}`,...(q=(h=p.parameters)==null?void 0:h.docs)==null?void 0:q.source}}};export{a as Example,c as Features,l as Geotag,p as Resort,G as __namedExportsOrder,I as default};
