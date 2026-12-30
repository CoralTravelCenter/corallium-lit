import{s as oe}from"./iframe-C8I8eIYv.js";import{f as ee,g as se,v as ne,b as ce}from"./builder-utZFT-h1.js";import{c as ie,r as ae,a as le,t as te,e as ge,u as pe}from"./component-CjrexAI5.js";import"./preload-helper-Dp1pzeXC.js";import"./accordion-DIWaWXth.js";import"./blocks-DIi7CcvB.js";oe();const{expect:n,waitFor:T}=__STORYBOOK_MODULE_TEST__,ve={id:"coral-pictorial",title:"Карточки и контент/Карточка с изображением",component:"coral-pictorial",tags:["autodocs"],parameters:{docs:ie}};function re(t,e){const a=t.querySelector("coral-image");if(a.setAttribute("src",e.src),a.setAttribute("alt",e.alt),e.narrowSrc){const o=a.cloneNode();o.slot="visual-phone",o.setAttribute("src",e.narrowSrc),a.before(o,`
    `)}}const r={name:"Карточка с изображением",...le("coral-pictorial",{titleText:"Mantera Resort & Congress",description:"Отдых у моря, прогулки по набережной и завтрак с видом на горы.",actionLabel:"Выбрать отель",src:ge["coral-image"].controls.src,alt:"Курорт Mantera на берегу моря",narrowSrc:""}),render:(t,e)=>ae(t,e,re),play:async({canvasElement:t,canvas:e,args:a,globals:o})=>{var c,p;a=te(a,o);const s=t.querySelector("coral-pictorial");await s.updateComplete,await n(s.shadowRoot.querySelector('[part~="card"]')).toHaveClass(a.trait,a.layout),await n(((c=s.querySelector("h3"))==null?void 0:c.textContent)??"").toBe(a.titleText),await n(((p=s.querySelector("button"))==null?void 0:p.textContent)??"").toBe(a.actionLabel);const i=s.shadowRoot.querySelector('[part="visual"] slot').assignedElements()[0];await n(i.getAttribute("src")).toBe(i.slot==="visual-phone"?a.narrowSrc:a.src),await n(e.getByText("Скопировать")).toBeVisible()}},S={"start start":"Сверху слева","start end":"Сверху справа","end start":"Снизу слева","end end":"Снизу справа"},B={control:{type:"select",labels:S},options:Object.keys(S)},E={"ui--seawaves--regular":"Волны","ui--sunlight--regular":"Солнце","ui--map--solid":"Карта","ui--calendar--regular":"Календарь","":"Без иконки"},q={control:{type:"select",labels:E},options:Object.keys(E)},g={firstTag:{name:"Первый тег",control:"text"},firstTagIcon:{name:"Иконка первого тега",...q},secondTag:{name:"Второй тег",control:"text"},secondTagIcon:{name:"Иконка второго тега",...q},tagsPlace:{name:"Положение тегов",...B},geotag:{name:"Геометка",control:"text"},geotagPlace:{name:"Положение геометки",...B}};for(const t of Object.values(g))t.table={category:"Содержимое"};g.tagsPlace.if={arg:"hasFeatures"};g.firstTagIcon.if={arg:"firstTag"};g.secondTagIcon.if={arg:"secondTag"};g.geotagPlace.if={arg:"geotag"};function ue(t,e){re(t,e);const a=[[e.firstTag,e.firstTagIcon],[e.secondTag,e.secondTagIcon]].filter(([o])=>o);for(const o of t.querySelectorAll("coral-image"))if(e.geotag&&(o.setAttribute("geotag",e.geotag),o.setAttribute("geotag-place",e.geotagPlace)),!!a.length){e.tagsPlace&&o.setAttribute("features-place",e.tagsPlace);for(const[s,i]of a){const c=o.ownerDocument.createElement("coral-tag");c.slot="features",i&&c.setAttribute("icon",i),c.textContent=s,o.append(`
        `,c)}o.append(`
    `)}}const w={name:"Карточка с тегами на фото",args:{...r.args,hasFeatures:!0,firstTag:"Первая береговая линия",secondTag:"Открытый бассейн",firstTagIcon:"ui--seawaves--regular",secondTagIcon:"ui--sunlight--regular",tagsPlace:"start start",geotag:"Сочи",geotagPlace:"end start"},argTypes:{...r.argTypes,...g},parameters:{controls:{include:[...r.parameters.controls.include,...Object.entries(g).flatMap(([t,e])=>[t,e.name])]}},render:(t,e)=>(pe(!!(t.firstTag||t.secondTag)),ae(t,e,ue)),play:async t=>{await r.play(t);const{canvasElement:e}=t,a=te(t.args,t.globals),s=e.querySelector("coral-pictorial").shadowRoot.querySelector('[part="visual"] slot').assignedElements()[0];await s.updateComplete;const i=s.shadowRoot.querySelector('slot[name="features"]').assignedElements();await n(i.map(d=>d.textContent)).toEqual([a.firstTag,a.secondTag].filter(Boolean));const c=[a.firstTagIcon,a.secondTagIcon].filter((d,m)=>[a.firstTag,a.secondTag][m]);for(const[d,m]of i.entries()){await m.updateComplete,await n(m).toBeVisible();const h=m.shadowRoot.querySelector("coral-icon");c[d]?await n(h).toHaveAttribute("icon",c[d]):await n(h).toBeNull()}const p=s.shadowRoot.querySelector('[part="geotag-label"]');a.geotag?(await n(p).toBeVisible(),await n(p.textContent).toBe(a.geotag)):await n(p).toBeNull()}},y={tags:["!dev"],...r,name:"Текст поверх фотографии",args:{...r.args,trait:"vivid","info-fraction":"2/5"}},f={tags:["!dev"],...r,name:"Текст слева, фото справа",args:{...r.args,layout:"alt","info-fraction":"1/3",titleText:"Каникулы в Сочи"}},x={tags:["!dev"],...r,name:"Высота по содержимому",args:{...r.args,"auto-height":!0,titleText:"Выходные у моря",description:"Две ночи с завтраком."}},v={tags:["!dev"],...r,name:"Без кнопки",args:{...r.args,actionLabel:""}},u={...r,name:"Фото для узкой карточки",args:{...r.args,titleText:"Зимняя Турция",description:"Выберите курорт для первых спусков или катания на сложных трассах.",src:"https://b2ccdn.coral.ru/content/img/gid_po_otdyhu/banner_gorn_turkey_6.webp",narrowSrc:"https://b2ccdn.coral.ru/content/img/gid_po_otdyhu/banner_gorn_turkey_5.webp",alt:"Заснеженные склоны в Турции",actionLabel:"Выбрать курорт"}},l={name:"Конструктор",parameters:ce,args:ne("coral-pictorial",r.args.src,r.args.alt),render:se,play:ee},b={...l,tags:["!dev"],name:"Адаптивная карточка с группой кнопок",args:{...l.args,actions:"group",responsive:!0,fraction:"custom",custom:"2/5",photos:{...l.args.photos,phone:{src:u.args.narrowSrc}}},play:async t=>{await ee(t);const{canvas:e,canvasElement:a,userEvent:o}=t;await o.click(e.getByRole("button",{name:"Телефон"}));const s=a.querySelector("coral-pictorial");await T(()=>n(s.shadowRoot.querySelector('[part="visual"] slot').name).toBe("visual-phone")),await n(s.shadowRoot.querySelector('[part~="container"]').offsetWidth).toBe(390),await o.click(e.getByRole("button",{name:"Планшет"})),await T(()=>n(s.shadowRoot.querySelector('[part="visual"] slot').name).toBe("visual-wide")),await n(s.querySelector("coral-button-group")).toBeVisible(),await n(s).toHaveAttribute("info-fraction","2/5"),await n(s.querySelector('[slot="visual-phone"]')).toHaveAttribute("src",u.args.narrowSrc)}},be=["Example","WithTags","Vivid","Reversed","AutoHeight","WithoutAction","Responsive","Builder","BuilderResponsive"];var R,_,C;r.parameters={...r.parameters,docs:{...(R=r.parameters)==null?void 0:R.docs,source:{originalSource:`{
    name: 'Карточка с изображением',
    ...controlsFor('coral-pictorial', {
        titleText: 'Mantera Resort & Congress', description: 'Отдых у моря, прогулки по набережной и завтрак с видом на горы.',
        actionLabel: 'Выбрать отель', src: examples['coral-image'].controls.src, alt: 'Курорт Mantera на берегу моря',
        narrowSrc: '',
    }),
    render: (args, context) => renderComponent(args, context, prepareCard),
    play: async ({ canvasElement, canvas, args, globals }) => {
        args = typographyArgs(args, globals);
        const card = canvasElement.querySelector('coral-pictorial');
        await card.updateComplete;
        await expect(card.shadowRoot.querySelector('[part~="card"]')).toHaveClass(args.trait, args.layout);
        await expect(card.querySelector('h3')?.textContent ?? '').toBe(args.titleText);
        await expect(card.querySelector('button')?.textContent ?? '').toBe(args.actionLabel);
        const image = card.shadowRoot.querySelector('[part="visual"] slot').assignedElements()[0];
        await expect(image.getAttribute('src')).toBe(image.slot === 'visual-phone' ? args.narrowSrc : args.src);
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(C=(_=r.parameters)==null?void 0:_.docs)==null?void 0:C.source}}};var A,P,k;w.parameters={...w.parameters,docs:{...(A=w.parameters)==null?void 0:A.docs,source:{originalSource:`{
    name: 'Карточка с тегами на фото',
    args: {
        ...Example.args, hasFeatures: true, firstTag: 'Первая береговая линия', secondTag: 'Открытый бассейн',
        firstTagIcon: 'ui--seawaves--regular', secondTagIcon: 'ui--sunlight--regular',
        tagsPlace: 'start start', geotag: 'Сочи', geotagPlace: 'end start',
    },
    argTypes: { ...Example.argTypes, ...tagControls },
    parameters: { controls: { include: [
        ...Example.parameters.controls.include,
        ...Object.entries(tagControls).flatMap(([key, field]) => [key, field.name]),
    ] } },
    render: (args, context) => {
        useFeaturePlacement(Boolean(args.firstTag || args.secondTag));
        return renderComponent(args, context, prepareTaggedCard);
    },
    play: async (context) => {
        await Example.play(context);
        const { canvasElement } = context;
        const args = typographyArgs(context.args, context.globals);
        const card = canvasElement.querySelector('coral-pictorial');
        const image = card.shadowRoot.querySelector('[part="visual"] slot').assignedElements()[0];
        await image.updateComplete;
        const tags = image.shadowRoot.querySelector('slot[name="features"]').assignedElements();
        await expect(tags.map(tag => tag.textContent)).toEqual([args.firstTag, args.secondTag].filter(Boolean));
        const icons = [args.firstTagIcon, args.secondTagIcon].filter((_, i) => [args.firstTag, args.secondTag][i]);
        for (const [index, tag] of tags.entries()) {
            await tag.updateComplete;
            await expect(tag).toBeVisible();
            const icon = tag.shadowRoot.querySelector('coral-icon');
            if (icons[index]) await expect(icon).toHaveAttribute('icon', icons[index]);
            else await expect(icon).toBeNull();
        }
        const place = image.shadowRoot.querySelector('[part="geotag-label"]');
        if (args.geotag) {
            await expect(place).toBeVisible();
            await expect(place.textContent).toBe(args.geotag);
        } else await expect(place).toBeNull();
    },
}`,...(k=(P=w.parameters)==null?void 0:P.docs)==null?void 0:k.source}}};var I,V,F;y.parameters={...y.parameters,docs:{...(I=y.parameters)==null?void 0:I.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Текст поверх фотографии',
    args: { ...Example.args, trait: 'vivid', 'info-fraction': '2/5' },
}`,...(F=(V=y.parameters)==null?void 0:V.docs)==null?void 0:F.source}}};var H,L,O;f.parameters={...f.parameters,docs:{...(H=f.parameters)==null?void 0:H.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Текст слева, фото справа',
    args: { ...Example.args, layout: 'alt', 'info-fraction': '1/3', titleText: 'Каникулы в Сочи' },
}`,...(O=(L=f.parameters)==null?void 0:L.docs)==null?void 0:O.source}}};var M,W,j;x.parameters={...x.parameters,docs:{...(M=x.parameters)==null?void 0:M.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Высота по содержимому',
    args: { ...Example.args, 'auto-height': true, titleText: 'Выходные у моря', description: 'Две ночи с завтраком.' },
}`,...(j=(W=x.parameters)==null?void 0:W.docs)==null?void 0:j.source}}};var N,D,K;v.parameters={...v.parameters,docs:{...(N=v.parameters)==null?void 0:N.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Без кнопки',
    args: { ...Example.args, actionLabel: '' },
}`,...(K=(D=v.parameters)==null?void 0:D.docs)==null?void 0:K.source}}};var U,Y,z;u.parameters={...u.parameters,docs:{...(U=u.parameters)==null?void 0:U.docs,source:{originalSource:`{
    ...Example,
    name: 'Фото для узкой карточки',
    args: {
        ...Example.args, titleText: 'Зимняя Турция',
        description: 'Выберите курорт для первых спусков или катания на сложных трассах.',
        src: 'https://b2ccdn.coral.ru/content/img/gid_po_otdyhu/banner_gorn_turkey_6.webp',
        narrowSrc: 'https://b2ccdn.coral.ru/content/img/gid_po_otdyhu/banner_gorn_turkey_5.webp',
        alt: 'Заснеженные склоны в Турции', actionLabel: 'Выбрать курорт',
    },
}`,...(z=(Y=u.parameters)==null?void 0:Y.docs)==null?void 0:z.source}}};var G,J,Q;l.parameters={...l.parameters,docs:{...(G=l.parameters)==null?void 0:G.docs,source:{originalSource:`{
    name: 'Конструктор',
    parameters: builderParameters,
    args: visualArgs('coral-pictorial', Example.args.src, Example.args.alt),
    render: renderVisual,
    play: checkVisual,
}`,...(Q=(J=l.parameters)==null?void 0:J.docs)==null?void 0:Q.source}}};var X,Z,$;b.parameters={...b.parameters,docs:{...(X=b.parameters)==null?void 0:X.docs,source:{originalSource:`{
    ...Builder, tags: ['!dev'], name: 'Адаптивная карточка с группой кнопок',
    args: {
        ...Builder.args, actions: 'group', responsive: true, fraction: 'custom', custom: '2/5',
        photos: { ...Builder.args.photos, phone: { src: Responsive.args.narrowSrc } },
    },
    play: async context => {
        await checkVisual(context);
        const { canvas, canvasElement, userEvent } = context;
        await userEvent.click(canvas.getByRole('button', { name: 'Телефон' }));
        const card = canvasElement.querySelector('coral-pictorial');
        await waitFor(() => expect(card.shadowRoot.querySelector('[part="visual"] slot').name).toBe('visual-phone'));
        await expect(card.shadowRoot.querySelector('[part~="container"]').offsetWidth).toBe(390);
        await userEvent.click(canvas.getByRole('button', { name: 'Планшет' }));
        await waitFor(() => expect(card.shadowRoot.querySelector('[part="visual"] slot').name).toBe('visual-wide'));
        await expect(card.querySelector('coral-button-group')).toBeVisible();
        await expect(card).toHaveAttribute('info-fraction', '2/5');
        await expect(card.querySelector('[slot="visual-phone"]')).toHaveAttribute('src', Responsive.args.narrowSrc);
    },
}`,...($=(Z=b.parameters)==null?void 0:Z.docs)==null?void 0:$.source}}};export{x as AutoHeight,l as Builder,b as BuilderResponsive,r as Example,u as Responsive,f as Reversed,y as Vivid,w as WithTags,v as WithoutAction,be as __namedExportsOrder,ve as default};
