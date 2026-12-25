import{s as I}from"./iframe-DuGrlYz3.js";import{c as J,r as N,a as P}from"./component-BlDgxrp_.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-Cdi1kjwF.js";I();const{expect:e,waitFor:y}=__STORYBOOK_MODULE_TEST__,et={id:"coral-collection",title:"Карточки и контент/Коллекция карточек",component:"coral-collection",tags:["autodocs"],parameters:{docs:J}},U=P("coral-collection",{titleText:"Горнолыжные курорты Турции"});U.argTypes.layout.control={type:"select",labels:{"1 strict":"Одна колонка","1 strict / 2 strict":"До двух колонок","1 strict / 2 strict / 3 strict":"До трёх колонок","1 strict / 2 strict / 4 strict":"До четырёх колонок","1 strict / 2 auto / 3 auto":"До трёх колонок по содержимому"}};const t={name:"Коллекция карточек",...U,render:N,play:async({canvasElement:Y,canvas:j,args:o,userEvent:f})=>{const s=Y.querySelector("coral-collection");await s.updateComplete;const c=s.querySelectorAll("coral-pictorial");await e(c).toHaveLength(4);for(const[a,w]of c.entries()){await w.updateComplete;const z=o["items-layout"]==="alternate"?a%2?"alt":"normal":o["items-layout"];await e(w).toHaveAttribute("layout",z),await e(w).toHaveAttribute("trait",o["items-trait"])}if(await e(j.getByText("Скопировать")).toBeVisible(),o.overflow!=="scroll")return;const n=s.shadowRoot.querySelector('[part="items"]');if(n.scrollWidth<=n.clientWidth)return;const g=await y(()=>{const a=s.shadowRoot.querySelector("coral-pager");if(!a)throw new Error("Панель прокрутки ещё не появилась");return a});await g.updateComplete,await e(g.scale).toBe(o["pager-scale"]);const x=a=>g.shadowRoot.querySelector(`[preset="${a}"]`).shadowRoot.querySelector("button");await f.click(x("right")),await y(()=>e(n.scrollLeft).toBeGreaterThan(c[1].offsetLeft-c[0].offsetLeft-2)),await f.click(x("left")),await y(()=>e(n.scrollLeft).toBeLessThanOrEqual(1))}},l={...t,name:"Две колонки",args:{...t.args,layout:"1 strict / 2 strict"}},i={...t,name:"Четыре колонки",args:{...t.args,layout:"1 strict / 2 strict / 4 strict"}},u={...t,name:"Ширина по содержимому",args:{...t.args,layout:"1 strict / 2 auto / 3 auto"}},m={...t,name:"Чередование сторон",args:{...t.args,layout:"1 strict","items-layout":"alternate"}},r={...t,name:"Прокрутка с точками",args:{...t.args,overflow:"scroll"}},p={...t,name:"Прокрутка со шкалой",args:{...r.args,"pager-scale":"continuous"}},d={...t,name:"Только стрелки",args:{...r.args,"pager-scale":"off"}},at=["Example","TwoColumns","FourColumns","AutoColumns","Alternate","Scroll","Continuous","Arrows"];var S,E,h;t.parameters={...t.parameters,docs:{...(S=t.parameters)==null?void 0:S.docs,source:{originalSource:`{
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
}`,...(h=(E=t.parameters)==null?void 0:E.docs)==null?void 0:h.source}}};var C,v,q;l.parameters={...l.parameters,docs:{...(C=l.parameters)==null?void 0:C.docs,source:{originalSource:`{
    ...Example,
    name: 'Две колонки',
    args: { ...Example.args, layout: '1 strict / 2 strict' },
}`,...(q=(v=l.parameters)==null?void 0:v.docs)==null?void 0:q.source}}};var L,T,A;i.parameters={...i.parameters,docs:{...(L=i.parameters)==null?void 0:L.docs,source:{originalSource:`{
    ...Example,
    name: 'Четыре колонки',
    args: { ...Example.args, layout: '1 strict / 2 strict / 4 strict' },
}`,...(A=(T=i.parameters)==null?void 0:T.docs)==null?void 0:A.source}}};var B,b,R;u.parameters={...u.parameters,docs:{...(B=u.parameters)==null?void 0:B.docs,source:{originalSource:`{
    ...Example,
    name: 'Ширина по содержимому',
    args: { ...Example.args, layout: '1 strict / 2 auto / 3 auto' },
}`,...(R=(b=u.parameters)==null?void 0:b.docs)==null?void 0:R.source}}};var _,F,O;m.parameters={...m.parameters,docs:{...(_=m.parameters)==null?void 0:_.docs,source:{originalSource:`{
    ...Example,
    name: 'Чередование сторон',
    args: { ...Example.args, layout: '1 strict', 'items-layout': 'alternate' },
}`,...(O=(F=m.parameters)==null?void 0:F.docs)==null?void 0:O.source}}};var H,k,W;r.parameters={...r.parameters,docs:{...(H=r.parameters)==null?void 0:H.docs,source:{originalSource:`{
    ...Example,
    name: 'Прокрутка с точками',
    args: { ...Example.args, overflow: 'scroll' },
}`,...(W=(k=r.parameters)==null?void 0:k.docs)==null?void 0:W.source}}};var D,G,V;p.parameters={...p.parameters,docs:{...(D=p.parameters)==null?void 0:D.docs,source:{originalSource:`{
    ...Example,
    name: 'Прокрутка со шкалой',
    args: { ...Scroll.args, 'pager-scale': 'continuous' },
}`,...(V=(G=p.parameters)==null?void 0:G.docs)==null?void 0:V.source}}};var $,K,M;d.parameters={...d.parameters,docs:{...($=d.parameters)==null?void 0:$.docs,source:{originalSource:`{
    ...Example,
    name: 'Только стрелки',
    args: { ...Scroll.args, 'pager-scale': 'off' },
}`,...(M=(K=d.parameters)==null?void 0:K.docs)==null?void 0:M.source}}};export{m as Alternate,d as Arrows,u as AutoColumns,p as Continuous,t as Example,i as FourColumns,r as Scroll,l as TwoColumns,at as __namedExportsOrder,et as default};
