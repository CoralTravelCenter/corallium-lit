import{s as J}from"./iframe-S-8CmtPc.js";import{c as Q,a as V,r as K}from"./component-BlX2lp6B.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-PEOmNlzH.js";J();const{expect:u,waitFor:S}=__STORYBOOK_MODULE_TEST__,W={id:"coral-accordion",title:"Аккордеон и подсказки/Аккордеон",component:"coral-accordion",tags:["autodocs"],parameters:{docs:Q}},k=[["Когда лучше бронировать отдых?","Бронируйте заранее, чтобы выбрать подходящий отель и удобные даты вылета."],["Как выбрать номер для семьи?","Укажите возраст детей в поиске и сравните варианты размещения в описании номера."],["Где посмотреть, что входит в тур?","В карточке тура проверьте тип питания, условия перелёта и наличие трансфера."]];function q(p,m={}){const o={},s={icon:"Имя иконки",secondOpen:"Второй ответ открыт",open:p>1?"Первый ответ открыт":"Ответ открыт"};k.slice(0,p).forEach(([t,n],e)=>{o["question"+e]=t,o["answer"+e]=n,s["question"+e]="Вопрос "+(e+1),s["answer"+e]="Ответ "+(e+1)});const a=V("coral-accordion",{...o,...m},s);return p===1?a.parameters.controls.exclude=["mode",a.argTypes.mode.name,"name",a.argTypes.name.name]:(a.argTypes.name.if={arg:"mode",eq:"single"},a.argTypes.secondOpen&&(a.argTypes.secondOpen.if={arg:"mode",eq:"multi"})),{...a,render:(t,n)=>K(t,n,e=>{p>1&&(e.setAttribute("mode",t.mode),t.mode==="single"&&!t.name.trim()&&e.setAttribute("name","booking"));for(let r=0;r<p;r++){const l=r?e.cloneNode(!0):e;l.querySelector('[slot="summary"]').textContent=t["question"+r].trim()||k[r][0],l.querySelector("p").textContent=t["answer"+r],r&&(l.toggleAttribute("open",r===1&&t.mode==="multi"&&t.secondOpen===!0),e.parentNode.append(`
`,l))}if(t.icon){const r=e.ownerDocument.createElement("coral-icon");r.slot="icon",r.setAttribute("icon",t.icon),r.setAttribute("icon-size","24px"),r.setAttribute("symbol-size","16px"),e.append("    ",r,`
`)}})}}const i={name:"Аккордеон",...q(1),play:async({canvasElement:p,userEvent:m,args:o})=>{const s=[...p.querySelectorAll("coral-accordion")];await Promise.all(s.map(n=>n.updateComplete));const a=s.map(n=>n.shadowRoot.querySelector("summary")),t=async(n,e)=>{await S(()=>{u(a[n].parentElement.open).toBe(e),u(s[n].open).toBe(e),e&&u(s[n].querySelector("p")).toBeVisible()})};if(await t(0,o.open),o.faq&&await S(()=>{const e=[...p.ownerDocument.head.querySelectorAll('script[type="application/ld+json"]')].map(c=>JSON.parse(c.textContent)).find(c=>c["@type"]==="FAQPage"),r=s.map(c=>[c.querySelector('[slot="summary"]').textContent,c.querySelector("p").textContent].map(I=>I.trim().replace(/\s+/g," "))).filter(([,c])=>c),l=(e==null?void 0:e.mainEntity)??[];u(l.map(c=>[c.name,c.acceptedAnswer.text])).toEqual(r)}),o.icon&&await u(s[0].querySelector('[slot="icon"]')).toHaveAttribute("icon",o.icon),await m.click(a[0]),await t(0,!o.open),a[0].focus(),await m.keyboard("{Enter}"),await t(0,o.open),s.length>1){const n=o.mode==="multi"&&!!o.secondOpen;await t(1,n),n&&await m.click(a[1]),o.open||await m.click(a[0]),await m.click(a[1]),await t(1,!0),await t(0,o.mode==="multi"),n||await m.click(a[1]),s[0].open!==o.open&&await m.click(a[0]),await t(0,o.open),await t(1,n)}for(const n of a)n.blur()}},d={tags:["!dev"],...i,name:"Открытый ответ",args:{...i.args,open:!0}},x=q(3),E=q(3,{secondOpen:!0}),w={...i,name:"Только один ответ",...x,args:{...x.args,name:"booking",mode:"single",open:!0}},g={...i,name:"Несколько ответов",...E,args:{...E.args,open:!0}},y={tags:["!dev"],...i,name:"Частые вопросы",...x,args:{...x.args,faq:!0}},f={tags:["!dev"],...i,name:"Своя иконка",...q(1,{icon:"ui--downarrow--regular"})},X=["Example","Open","Single","Multi","Faq","CustomIcon"];var O,b,h;i.parameters={...i.parameters,docs:{...(O=i.parameters)==null?void 0:O.docs,source:{originalSource:`{
    name: 'Аккордеон',
    ...accordion(1),
    play: async ({ canvasElement, userEvent, args }) => {
        const items = [...canvasElement.querySelectorAll('coral-accordion')];
        await Promise.all(items.map(item => item.updateComplete));
        const summaries = items.map(item => item.shadowRoot.querySelector('summary'));
        const check = async (index, open) => {
            await waitFor(() => {
                expect(summaries[index].parentElement.open).toBe(open);
                expect(items[index].open).toBe(open);
                if (open) expect(items[index].querySelector('p')).toBeVisible();
            });
        };
        await check(0, args.open);
        if (args.faq) {
            await waitFor(() => {
                const scripts = canvasElement.ownerDocument.head.querySelectorAll('script[type="application/ld+json"]');
                const faq = [...scripts].map(script => JSON.parse(script.textContent)).find(data => data['@type'] === 'FAQPage');
                const expected = items.map(item => [
                    item.querySelector('[slot="summary"]').textContent, item.querySelector('p').textContent,
                ].map(text => text.trim().replace(/\\s+/g, ' '))).filter(([, answer]) => answer);
                const entries = faq?.mainEntity ?? [];
                expect(entries.map(q => [q.name, q.acceptedAnswer.text])).toEqual(expected);
            });
        }
        if (args.icon) await expect(items[0].querySelector('[slot="icon"]')).toHaveAttribute('icon', args.icon);
        await userEvent.click(summaries[0]);
        await check(0, !args.open);
        summaries[0].focus();
        await userEvent.keyboard('{Enter}');
        await check(0, args.open);
        if (items.length > 1) {
            const secondOpen = args.mode === 'multi' && !!args.secondOpen;
            await check(1, secondOpen);
            if (secondOpen) await userEvent.click(summaries[1]);
            if (!args.open) await userEvent.click(summaries[0]);
            await userEvent.click(summaries[1]);
            await check(1, true);
            await check(0, args.mode === 'multi');
            if (!secondOpen) await userEvent.click(summaries[1]);
            if (items[0].open !== args.open) await userEvent.click(summaries[0]);
            await check(0, args.open);
            await check(1, secondOpen);
        }
        for (const summary of summaries) summary.blur();
    },
}`,...(h=(b=i.parameters)==null?void 0:b.docs)==null?void 0:h.source}}};var A,C,v;d.parameters={...d.parameters,docs:{...(A=d.parameters)==null?void 0:A.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Открытый ответ',
    args: { ...Example.args, open: true },
}`,...(v=(C=d.parameters)==null?void 0:C.docs)==null?void 0:v.source}}};var _,F,T;w.parameters={...w.parameters,docs:{...(_=w.parameters)==null?void 0:_.docs,source:{originalSource:`{
    ...Example,
    name: 'Только один ответ',
    ...group,
    args: { ...group.args, name: 'booking', mode: 'single', open: true },
}`,...(T=(F=w.parameters)==null?void 0:F.docs)==null?void 0:T.source}}};var B,D,N;g.parameters={...g.parameters,docs:{...(B=g.parameters)==null?void 0:B.docs,source:{originalSource:`{
    ...Example,
    name: 'Несколько ответов',
    ...multiple,
    args: { ...multiple.args, open: true },
}`,...(N=(D=g.parameters)==null?void 0:D.docs)==null?void 0:N.source}}};var P,M,R;y.parameters={...y.parameters,docs:{...(P=y.parameters)==null?void 0:P.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Частые вопросы',
    ...group,
    args: { ...group.args, faq: true },
}`,...(R=(M=y.parameters)==null?void 0:M.docs)==null?void 0:R.source}}};var j,z,H;f.parameters={...f.parameters,docs:{...(j=f.parameters)==null?void 0:j.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Своя иконка',
    ...accordion(1, { icon: 'ui--downarrow--regular' }),
}`,...(H=(z=f.parameters)==null?void 0:z.docs)==null?void 0:H.source}}};export{f as CustomIcon,i as Example,y as Faq,g as Multi,d as Open,w as Single,X as __namedExportsOrder,W as default};
