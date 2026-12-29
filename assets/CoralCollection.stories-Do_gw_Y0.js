import{s as I}from"./iframe-S-8CmtPc.js";import{c as J,r as N,a as P}from"./component-BlX2lp6B.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-PEOmNlzH.js";I();const{expect:e,waitFor:f}=__STORYBOOK_MODULE_TEST__,et={id:"coral-collection",title:"Карточки и контент/Коллекция карточек",component:"coral-collection",tags:["autodocs"],parameters:{docs:J}},y=P("coral-collection",{titleText:"Горнолыжные курорты Турции"});y.argTypes["pager-scale"].if={arg:"overflow",eq:"scroll"};y.argTypes.layout.control={type:"select",labels:{"1 strict":"Одна колонка","1 strict / 2 strict":"До двух колонок","1 strict / 2 strict / 3 strict":"До трёх колонок","1 strict / 2 strict / 4 strict":"До четырёх колонок","1 strict / 2 auto / 3 auto":"До трёх колонок по содержимому"}};const t={name:"Коллекция карточек",...y,render:N,play:async({canvasElement:Y,canvas:j,args:o,userEvent:x})=>{const s=Y.querySelector("coral-collection");await s.updateComplete;const c=s.querySelectorAll("coral-pictorial");await e(c).toHaveLength(4);for(const[a,w]of c.entries()){await w.updateComplete;const z=o["items-layout"]==="alternate"?a%2?"alt":"normal":o["items-layout"];await e(w).toHaveAttribute("layout",z),await e(w).toHaveAttribute("trait",o["items-trait"])}if(await e(j.getByText("Скопировать")).toBeVisible(),o.overflow!=="scroll")return;const n=s.shadowRoot.querySelector('[part="items"]');if(n.scrollWidth<=n.clientWidth)return;const g=await f(()=>{const a=s.shadowRoot.querySelector("coral-pager");if(!a)throw new Error("Панель прокрутки ещё не появилась");return a});await g.updateComplete,await e(g.scale).toBe(o["pager-scale"]);const v=a=>g.shadowRoot.querySelector(`[preset="${a}"]`).shadowRoot.querySelector("button");await x.click(v("right")),await f(()=>e(n.scrollLeft).toBeGreaterThan(c[1].offsetLeft-c[0].offsetLeft-2)),await x.click(v("left")),await f(()=>e(n.scrollLeft).toBeLessThanOrEqual(1))}},l={tags:["!dev"],...t,name:"Две колонки",args:{...t.args,layout:"1 strict / 2 strict"}},i={tags:["!dev"],...t,name:"Четыре колонки",args:{...t.args,layout:"1 strict / 2 strict / 4 strict"}},p={tags:["!dev"],...t,name:"Ширина по содержимому",args:{...t.args,layout:"1 strict / 2 auto / 3 auto"}},u={...t,name:"Чередование сторон",args:{...t.args,layout:"1 strict","items-layout":"alternate"}},r={...t,name:"Прокрутка с точками",args:{...t.args,overflow:"scroll"}},m={tags:["!dev"],...t,name:"Прокрутка со шкалой",args:{...r.args,"pager-scale":"continuous"}},d={tags:["!dev"],...t,name:"Только стрелки",args:{...r.args,"pager-scale":"off"}},at=["Example","TwoColumns","FourColumns","AutoColumns","Alternate","Scroll","Continuous","Arrows"];var S,E,h;t.parameters={...t.parameters,docs:{...(S=t.parameters)==null?void 0:S.docs,source:{originalSource:`{
    name: 'Коллекция карточек',
    ...controls,
    render: renderComponent,
    play: async ({ canvasElement, canvas, args, userEvent }) => {
        const collection = canvasElement.querySelector('coral-collection');
        await collection.updateComplete;
        const cards = collection.querySelectorAll('coral-pictorial');
        await expect(cards).toHaveLength(4);
        for (const [index, card] of cards.entries()) {
            await card.updateComplete;
            const layout = args['items-layout'] === 'alternate' ? (index % 2 ? 'alt' : 'normal') : args['items-layout'];
            await expect(card).toHaveAttribute('layout', layout);
            await expect(card).toHaveAttribute('trait', args['items-trait']);
        }
        await expect(canvas.getByText('Скопировать')).toBeVisible();
        if (args.overflow !== 'scroll') return;
        const list = collection.shadowRoot.querySelector('[part="items"]');
        if (list.scrollWidth <= list.clientWidth) return;
        const pager = await waitFor(() => {
            const element = collection.shadowRoot.querySelector('coral-pager');
            if (!element) throw new Error('Панель прокрутки ещё не появилась');
            return element;
        });
        await pager.updateComplete;
        await expect(pager.scale).toBe(args['pager-scale']);
        const arrow = preset => pager.shadowRoot.querySelector(\`[preset="\${preset}"]\`).shadowRoot.querySelector('button');
        await userEvent.click(arrow('right'));
        await waitFor(() => expect(list.scrollLeft).toBeGreaterThan(cards[1].offsetLeft - cards[0].offsetLeft - 2));
        await userEvent.click(arrow('left'));
        await waitFor(() => expect(list.scrollLeft).toBeLessThanOrEqual(1));
    },
}`,...(h=(E=t.parameters)==null?void 0:E.docs)==null?void 0:h.source}}};var C,q,T;l.parameters={...l.parameters,docs:{...(C=l.parameters)==null?void 0:C.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Две колонки',
    args: { ...Example.args, layout: '1 strict / 2 strict' },
}`,...(T=(q=l.parameters)==null?void 0:q.docs)==null?void 0:T.source}}};var L,A,B;i.parameters={...i.parameters,docs:{...(L=i.parameters)==null?void 0:L.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Четыре колонки',
    args: { ...Example.args, layout: '1 strict / 2 strict / 4 strict' },
}`,...(B=(A=i.parameters)==null?void 0:A.docs)==null?void 0:B.source}}};var b,R,_;p.parameters={...p.parameters,docs:{...(b=p.parameters)==null?void 0:b.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Ширина по содержимому',
    args: { ...Example.args, layout: '1 strict / 2 auto / 3 auto' },
}`,...(_=(R=p.parameters)==null?void 0:R.docs)==null?void 0:_.source}}};var F,O,H;u.parameters={...u.parameters,docs:{...(F=u.parameters)==null?void 0:F.docs,source:{originalSource:`{
    ...Example,
    name: 'Чередование сторон',
    args: { ...Example.args, layout: '1 strict', 'items-layout': 'alternate' },
}`,...(H=(O=u.parameters)==null?void 0:O.docs)==null?void 0:H.source}}};var k,W,D;r.parameters={...r.parameters,docs:{...(k=r.parameters)==null?void 0:k.docs,source:{originalSource:`{
    ...Example,
    name: 'Прокрутка с точками',
    args: { ...Example.args, overflow: 'scroll' },
}`,...(D=(W=r.parameters)==null?void 0:W.docs)==null?void 0:D.source}}};var G,V,$;m.parameters={...m.parameters,docs:{...(G=m.parameters)==null?void 0:G.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Прокрутка со шкалой',
    args: { ...Scroll.args, 'pager-scale': 'continuous' },
}`,...($=(V=m.parameters)==null?void 0:V.docs)==null?void 0:$.source}}};var K,M,U;d.parameters={...d.parameters,docs:{...(K=d.parameters)==null?void 0:K.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Только стрелки',
    args: { ...Scroll.args, 'pager-scale': 'off' },
}`,...(U=(M=d.parameters)==null?void 0:M.docs)==null?void 0:U.source}}};export{u as Alternate,d as Arrows,p as AutoColumns,m as Continuous,t as Example,i as FourColumns,r as Scroll,l as TwoColumns,at as __namedExportsOrder,et as default};
