import{s as le}from"./iframe-wlBBHLeI.js";import{m as O,n as H,r as me}from"./accordion-CQIgBEUo.js";import{c as pe,r as re,a as se}from"./component-C8SQkIPK.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-Bdv5RMOH.js";le();const{expect:l,waitFor:de}=__STORYBOOK_MODULE_TEST__,fe={id:"coral-accordion",title:"Аккордеон и подсказки/Аккордеон",component:"coral-accordion",tags:["autodocs"],parameters:{docs:pe}},d=[["Когда лучше бронировать отдых?","Бронируйте заранее, чтобы выбрать подходящий отель и удобные даты вылета."],["Как выбрать номер для семьи?","Укажите возраст детей в поиске и сравните варианты размещения в описании номера."],["Где посмотреть, что входит в тур?","В карточке тура проверьте тип питания, условия перелёта и наличие трансфера."]];function q(t,n={}){const e={},c={icon:"Имя иконки",secondOpen:"Второй ответ открыт",open:t>1?"Первый ответ открыт":"Ответ открыт"};d.slice(0,t).forEach(([a,o],r)=>{e["question"+r]=a,e["answer"+r]=o,c["question"+r]="Вопрос "+(r+1),c["answer"+r]="Ответ "+(r+1)});const i=se("coral-accordion",{...e,...n},c);return t===1?i.parameters.controls.exclude=["mode",i.argTypes.mode.name,"name",i.argTypes.name.name]:(i.argTypes.name.if={arg:"mode",eq:"single"},i.argTypes.secondOpen&&(i.argTypes.secondOpen.if={arg:"mode",eq:"multi"})),{...i,render:(a,o)=>re(a,o,r=>{t>1&&(r.setAttribute("mode",a.mode),a.mode==="single"&&!a.name.trim()&&r.setAttribute("name","booking"));for(let s=0;s<t;s++){const m=s?r.cloneNode(!0):r;m.querySelector('[slot="summary"]').textContent=a["question"+s].trim()||d[s][0],m.querySelector("p").textContent=a["answer"+s],s&&(m.toggleAttribute("open",s===1&&a.mode==="multi"&&a.secondOpen===!0),r.parentNode.append(`
`,m))}if(a.icon){const s=r.ownerDocument.createElement("coral-icon");s.slot="icon",s.setAttribute("icon",a.icon),s.setAttribute("icon-size","24px"),s.setAttribute("symbol-size","16px"),r.append("    ",s,`
`)}})}}const x={name:"Аккордеон",...q(1),play:async({canvasElement:t,userEvent:n,args:e})=>{const c=[...t.querySelectorAll("coral-accordion")];await Promise.all(c.map(o=>o.updateComplete));const i=c.map(o=>o.shadowRoot.querySelector("summary")),a=async(o,r)=>{await de(()=>{l(i[o].parentElement.open).toBe(r),l(c[o].open).toBe(r),r&&l(c[o].querySelector("p")).toBeVisible()})};if(await a(0,e.open),e.icon&&await l(c[0].querySelector('[slot="icon"]')).toHaveAttribute("icon",e.icon),await n.click(i[0]),await a(0,!e.open),i[0].focus(),await n.keyboard("{Enter}"),await a(0,e.open),c.length>1){const o=e.mode==="multi"&&!!e.secondOpen;await a(1,o),o&&await n.click(i[1]),e.open||await n.click(i[0]),await n.click(i[1]),await a(1,!0),await a(0,e.mode==="multi"),o||await n.click(i[1]),c[0].open!==e.open&&await n.click(i[0]),await a(0,e.open),await a(1,o)}for(const o of i)o.blur()}},S={name:"Аккордеон",...q(1),play:async({canvasElement:t,args:n})=>{const e=t.querySelector("coral-accordion");await e.updateComplete,await l(e.shadowRoot.querySelector("details").open).toBe(n.open)}},w=se("coral-accordion",{items:"",icon:""},{items:"Вопросы",icon:"Имя иконки"});delete w.args.open;w.argTypes.open={table:{disable:!0}};w.argTypes.items.control="object";w.argTypes.name.if={arg:"mode",eq:"single"};const b={...w,parameters:{controls:{disable:!0},coralBuilder:!0},name:"Конструктор",args:{...w.args,...O({}),name:"booking",items:d.map(([t,n])=>({question:t,answer:n,open:!1}))},render:(t,n)=>re(t,n,e=>{var C;const c=e.parentNode;if(e.remove(),e.setAttribute("mode",t.mode),t.mode==="single"?e.setAttribute("name",((C=t.name)==null?void 0:C.trim())||"booking"):e.removeAttribute("name"),t.icon){const p=e.ownerDocument.createElement("coral-icon");p.slot="icon",p.setAttribute("icon",t.icon),p.setAttribute("icon-size","24px"),p.setAttribute("symbol-size","16px"),e.append("    ",p,`
`)}const{questionTag:i,answerTag:a,wrapSection:o,gap:r}=O(t),s=e.ownerDocument,m=s.createElement("div");if(m.className="coral-flex-col coral-gap-"+r,o){const p=s.createElement("section");p.className="corallium coral-text-base",p.append(`
    `,m,`
`),c.append(p)}else c.append(m);const u=o?"    ":"",f=`
`+u+"    ";H(t.items,t.mode).forEach(p=>{const{question:ie,open:ce}=p,y=e.cloneNode(!0),k=s.createElement(i);k.slot="summary",k.className="coral-heading-20",k.textContent=ie;const E=s.createElement(a);E.className="coral-text-base",me(E,p);const N=y.querySelector('[slot="icon"]');y.replaceChildren(f+"    ",k,f+"    ",E),N&&y.append(f+"    ",N),y.append(f),y.toggleAttribute("open",ce),m.append(f,y)}),m.append(`
`+u)}),play:async({canvasElement:t,args:n})=>{const e=[...t.querySelectorAll("coral-accordion")],c=H(n.items,n.mode);if(await l(e).toHaveLength(c.length),!e.length)return;const{questionTag:i,answerTag:a,wrapSection:o,gap:r}=O(n),s=e[0].parentElement;await l(s).toHaveClass("coral-flex-col","coral-gap-"+r),await l(s.parentElement.matches("section.corallium.coral-text-base")).toBe(o);for(const[m,u]of e.entries())await u.updateComplete,await l(u.querySelector('[slot="summary"]').localName).toBe(i),await l(u.querySelector(".coral-text-base").localName).toBe(a),await l(u.shadowRoot.querySelector("details").open).toBe(c[m].open)}},g={...b,tags:["!dev"],name:"Ссылка в ответе",parameters:w.parameters,args:{...b.args,items:[{question:d[1][0],answer:d[1][1],open:!0,links:[{start:d[1][1].indexOf("описании"),end:d[1][1].length,href:"/rooms/",newTab:!0}]}]},play:async({canvas:t})=>{const n=await t.findByRole("link",{name:/описании\s+номера/});await l(n).toBeVisible(),await l(n).toHaveAttribute("href","/rooms/"),await l(n).toHaveAttribute("target","_blank"),await l(n).toHaveAttribute("rel","noopener noreferrer")}},A={...g,tags:["!dev"],name:"Форматирование ответа",args:{...g.args,items:[{...g.args.items[0],bold:[{start:0,end:7}],italic:[{start:d[1][1].indexOf("описании"),end:d[1][1].length}]}]},play:async({canvas:t})=>{const n=await t.findByRole("link");await l(n.querySelector("em")).toBeVisible(),await l(t.getByText("Укажите",{selector:"strong"})).toBeVisible()}},B={tags:["!dev"],...x,name:"Открытый ответ",args:{...x.args,open:!0}},_=q(3),R=q(3,{secondOpen:!0}),v={tags:["!dev"],...x,name:"Только один ответ",..._,args:{..._.args,name:"booking",mode:"single",open:!0}},h={tags:["!dev"],...x,name:"Несколько ответов",...R,args:{...R.args,open:!0}},T={tags:["!dev"],...x,name:"Своя иконка",...q(1,{icon:"ui--downarrow--regular"})},xe=["Example","Builder","LinkedAnswer","FormattedAnswer","Open","Single","Multi","CustomIcon"];var z,L,D;S.parameters={...S.parameters,docs:{...(z=S.parameters)==null?void 0:z.docs,source:{originalSource:`{
    name: 'Аккордеон',
    ...accordion(1),
    play: async ({ canvasElement, args }) => {
        const item = canvasElement.querySelector('coral-accordion');
        await item.updateComplete;
        await expect(item.shadowRoot.querySelector('details').open).toBe(args.open);
    },
}`,...(D=(L=S.parameters)==null?void 0:L.docs)==null?void 0:D.source}}};var V,I,F;b.parameters={...b.parameters,docs:{...(V=b.parameters)==null?void 0:V.docs,source:{originalSource:`{
    ...builder,
    parameters: { controls: { disable: true }, coralBuilder: true },
    name: 'Конструктор',
    args: {
        ...builder.args, ...markupOptions({}), name: 'booking',
        items: questions.map(([question, answer]) => ({ question, answer, open: false })),
    },
    render: (args, context) => renderComponent(args, context, first => {
        const parent = first.parentNode;
        first.remove();
        first.setAttribute('mode', args.mode);
        if (args.mode === 'single') first.setAttribute('name', args.name?.trim() || 'booking');
        else first.removeAttribute('name');
        if (args.icon) {
            const icon = first.ownerDocument.createElement('coral-icon');
            icon.slot = 'icon';
            icon.setAttribute('icon', args.icon);
            icon.setAttribute('icon-size', '24px');
            icon.setAttribute('symbol-size', '16px');
            first.append('    ', icon, '\\n');
        }
        const { questionTag, answerTag, wrapSection, gap } = markupOptions(args);
        const doc = first.ownerDocument;
        const group = doc.createElement('div');
        group.className = 'coral-flex-col coral-gap-' + gap;
        if (wrapSection) {
            const section = doc.createElement('section');
            section.className = 'corallium coral-text-base';
            section.append('\\n    ', group, '\\n');
            parent.append(section);
        } else parent.append(group);

        const indent = wrapSection ? '    ' : '';
        const pad = '\\n' + indent + '    ';
        normalizeItems(args.items, args.mode).forEach(row => {
            const { question, open } = row;
            const item = first.cloneNode(true);
            const summary = doc.createElement(questionTag);
            summary.slot = 'summary';
            summary.className = 'coral-heading-20';
            summary.textContent = question;
            const answer = doc.createElement(answerTag);
            answer.className = 'coral-text-base';
            renderAnswer(answer, row);
            const icon = item.querySelector('[slot="icon"]');
            item.replaceChildren(pad + '    ', summary, pad + '    ', answer);
            if (icon) item.append(pad + '    ', icon);
            item.append(pad);
            item.toggleAttribute('open', open);
            group.append(pad, item);
        });
        group.append('\\n' + indent);
    }),
    play: async ({ canvasElement, args }) => {
        const items = [...canvasElement.querySelectorAll('coral-accordion')];
        const expected = normalizeItems(args.items, args.mode);
        await expect(items).toHaveLength(expected.length);
        if (!items.length) return;
        const { questionTag, answerTag, wrapSection, gap } = markupOptions(args);
        const group = items[0].parentElement;
        await expect(group).toHaveClass('coral-flex-col', 'coral-gap-' + gap);
        await expect(group.parentElement.matches('section.corallium.coral-text-base')).toBe(wrapSection);
        for (const [index, item] of items.entries()) {
            await item.updateComplete;
            await expect(item.querySelector('[slot="summary"]').localName).toBe(questionTag);
            await expect(item.querySelector('.coral-text-base').localName).toBe(answerTag);
            await expect(item.shadowRoot.querySelector('details').open).toBe(expected[index].open);
        }
    },
}`,...(F=(I=b.parameters)==null?void 0:I.docs)==null?void 0:F.source}}};var M,j,K;g.parameters={...g.parameters,docs:{...(M=g.parameters)==null?void 0:M.docs,source:{originalSource:`{
    ...Builder,
    tags: ['!dev'],
    name: 'Ссылка в ответе',
    parameters: builder.parameters,
    args: { ...Builder.args, items: [{
        question: questions[1][0], answer: questions[1][1], open: true,
        links: [{ start: questions[1][1].indexOf('описании'), end: questions[1][1].length,
            href: '/rooms/', newTab: true }],
    }] },
    play: async ({ canvas }) => {
        const link = await canvas.findByRole('link', { name: /описании\\s+номера/ });
        await expect(link).toBeVisible();
        await expect(link).toHaveAttribute('href', '/rooms/');
        await expect(link).toHaveAttribute('target', '_blank');
        await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    },
}`,...(K=(j=g.parameters)==null?void 0:j.docs)==null?void 0:K.source}}};var P,U,Y;A.parameters={...A.parameters,docs:{...(P=A.parameters)==null?void 0:P.docs,source:{originalSource:`{
    ...LinkedAnswer,
    tags: ['!dev'],
    name: 'Форматирование ответа',
    args: { ...LinkedAnswer.args, items: [{
        ...LinkedAnswer.args.items[0],
        bold: [{ start: 0, end: 7 }],
        italic: [{ start: questions[1][1].indexOf('описании'), end: questions[1][1].length }],
    }] },
    play: async ({ canvas }) => {
        const link = await canvas.findByRole('link');
        await expect(link.querySelector('em')).toBeVisible();
        await expect(canvas.getByText('Укажите', { selector: 'strong' })).toBeVisible();
    },
}`,...(Y=(U=A.parameters)==null?void 0:U.docs)==null?void 0:Y.source}}};var G,J,Q;B.parameters={...B.parameters,docs:{...(G=B.parameters)==null?void 0:G.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...original,
    name: 'Открытый ответ',
    args: { ...original.args, open: true },
}`,...(Q=(J=B.parameters)==null?void 0:J.docs)==null?void 0:Q.source}}};var W,X,Z;v.parameters={...v.parameters,docs:{...(W=v.parameters)==null?void 0:W.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...original,
    name: 'Только один ответ',
    ...group,
    args: { ...group.args, name: 'booking', mode: 'single', open: true },
}`,...(Z=(X=v.parameters)==null?void 0:X.docs)==null?void 0:Z.source}}};var $,ee,te;h.parameters={...h.parameters,docs:{...($=h.parameters)==null?void 0:$.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...original,
    name: 'Несколько ответов',
    ...multiple,
    args: { ...multiple.args, open: true },
}`,...(te=(ee=h.parameters)==null?void 0:ee.docs)==null?void 0:te.source}}};var ne,ae,oe;T.parameters={...T.parameters,docs:{...(ne=T.parameters)==null?void 0:ne.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...original,
    name: 'Своя иконка',
    ...accordion(1, { icon: 'ui--downarrow--regular' }),
}`,...(oe=(ae=T.parameters)==null?void 0:ae.docs)==null?void 0:oe.source}}};export{b as Builder,T as CustomIcon,S as Example,A as FormattedAnswer,g as LinkedAnswer,h as Multi,B as Open,v as Single,xe as __namedExportsOrder,fe as default};
