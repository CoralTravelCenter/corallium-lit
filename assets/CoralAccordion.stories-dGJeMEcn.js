import{s as we}from"./iframe-BToH7OR1.js";import{m as O,n as _,r as ye}from"./accordion-DIWaWXth.js";import{c as be,r as me,a as pe}from"./component-z16DSrKg.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-CzUD1RvF.js";we();const{expect:o,waitFor:xe}=__STORYBOOK_MODULE_TEST__,he={id:"coral-accordion",title:"Аккордеон и подсказки/Аккордеон",component:"coral-accordion",tags:["autodocs"],parameters:{docs:be}},d=[["Когда лучше бронировать отдых?","Бронируйте заранее, чтобы выбрать подходящий отель и удобные даты вылета."],["Как выбрать номер для семьи?","Укажите возраст детей в поиске и сравните варианты размещения в описании номера."],["Где посмотреть, что входит в тур?","В карточке тура проверьте тип питания, условия перелёта и наличие трансфера."]];function f(n,t={}){const e={},l={icon:"Имя иконки",secondOpen:"Второй ответ открыт",open:n>1?"Первый ответ открыт":"Ответ открыт"};d.slice(0,n).forEach(([a,r],s)=>{e["question"+s]=a,e["answer"+s]=r,l["question"+s]="Вопрос "+(s+1),l["answer"+s]="Ответ "+(s+1)});const c=pe("coral-accordion",{...e,...t},l);return n===1?c.parameters.controls.exclude=["mode",c.argTypes.mode.name,"name",c.argTypes.name.name]:(c.argTypes.name.if={arg:"mode",eq:"single"},c.argTypes.secondOpen&&(c.argTypes.secondOpen.if={arg:"mode",eq:"multi"})),{...c,render:(a,r)=>me(a,r,s=>{n>1&&(s.setAttribute("mode",a.mode),a.mode==="single"&&!a.name.trim()&&s.setAttribute("name","booking"));for(let i=0;i<n;i++){const m=i?s.cloneNode(!0):s;m.querySelector('[slot="summary"]').textContent=a["question"+i].trim()||d[i][0],m.querySelector("p").textContent=a["answer"+i],i&&(m.toggleAttribute("open",i===1&&a.mode==="multi"&&a.secondOpen===!0),s.parentNode.append(`
`,m))}if(a.icon){const i=s.ownerDocument.createElement("coral-icon");i.slot="icon",i.setAttribute("icon",a.icon),i.setAttribute("icon-size","24px"),i.setAttribute("symbol-size","16px"),s.append("    ",i,`
`)}})}}const q={name:"Аккордеон",...f(1),play:async({canvasElement:n,userEvent:t,args:e})=>{const l=[...n.querySelectorAll("coral-accordion")];await Promise.all(l.map(r=>r.updateComplete));const c=l.map(r=>r.shadowRoot.querySelector("summary")),a=async(r,s)=>{await xe(()=>{o(c[r].parentElement.open).toBe(s),o(l[r].open).toBe(s),s&&o(l[r].querySelector("p")).toBeVisible()})};if(await a(0,e.open),e.icon&&await o(l[0].querySelector('[slot="icon"]')).toHaveAttribute("icon",e.icon),await t.click(c[0]),await a(0,!e.open),c[0].focus(),await t.keyboard("{Enter}"),await a(0,e.open),l.length>1){const r=e.mode==="multi"&&!!e.secondOpen;await a(1,r),r&&await t.click(c[1]),e.open||await t.click(c[0]),await t.click(c[1]),await a(1,!0),await a(0,e.mode==="multi"),r||await t.click(c[1]),l[0].open!==e.open&&await t.click(c[0]),await a(0,e.open),await a(1,r)}for(const r of c)r.blur()}},k={name:"Аккордеон",...f(1),play:async({canvasElement:n,args:t})=>{const e=n.querySelector("coral-accordion");await e.updateComplete,await o(e.shadowRoot.querySelector("details").open).toBe(t.open)}},y=pe("coral-accordion",{items:"",icon:""},{items:"Вопросы",icon:"Имя иконки"});delete y.args.open;y.argTypes.open={table:{disable:!0}};y.argTypes.items.control="object";y.argTypes.name.if={arg:"mode",eq:"single"};const u={...y,parameters:{controls:{disable:!0},coralBuilder:!0},name:"Конструктор",args:{...y.args,...O({}),name:"booking",items:d.map(([n,t])=>({question:n,answer:t,open:!1}))},render:(n,t)=>me(n,t,e=>{var H;const l=e.parentNode;if(e.remove(),e.setAttribute("mode",n.mode),n.mode==="single"?e.setAttribute("name",((H=n.name)==null?void 0:H.trim())||"booking"):e.removeAttribute("name"),n.icon){const p=e.ownerDocument.createElement("coral-icon");p.slot="icon",p.setAttribute("icon",n.icon),p.setAttribute("icon-size","24px"),p.setAttribute("symbol-size","16px"),e.append("    ",p,`
`)}const{questionTag:c,answerTag:a,wrapSection:r,gap:s}=O(n),i=e.ownerDocument,m=i.createElement("div");if(m.className="coral-flex-col coral-gap-"+s,r){const p=i.createElement("section");p.className="corallium coral-text-base",p.append(`
    `,m,`
`),l.append(p)}else l.append(m);const w=r?"    ":"",x=`
`+w+"    ";_(n.items,n.mode).forEach(p=>{const{question:ue,open:ge}=p,b=e.cloneNode(!0),S=i.createElement(c);S.slot="summary",S.className="coral-heading-20",S.textContent=ue;const C=i.createElement(p.lists?"div":a);C.className="coral-text-base",ye(C,p);const L=b.querySelector('[slot="icon"]');b.replaceChildren(x+"    ",S,x+"    ",C),L&&b.append(x+"    ",L),b.append(x),b.toggleAttribute("open",ge),m.append(x,b)}),m.append(`
`+w)}),play:async({canvasElement:n,args:t})=>{const e=[...n.querySelectorAll("coral-accordion")],l=_(t.items,t.mode);if(await o(e).toHaveLength(l.length),!e.length)return;const{questionTag:c,answerTag:a,wrapSection:r,gap:s}=O(t),i=e[0].parentElement;await o(i).toHaveClass("coral-flex-col","coral-gap-"+s),await o(i.parentElement.matches("section.corallium.coral-text-base")).toBe(r);for(const[m,w]of e.entries())await w.updateComplete,await o(w.querySelector('[slot="summary"]').localName).toBe(c),await o(w.querySelector(".coral-text-base").localName).toBe(l[m].lists?"div":a),await o(w.shadowRoot.querySelector("details").open).toBe(l[m].open)}},g={...u,tags:["!dev"],name:"Ссылка в ответе",parameters:y.parameters,args:{...u.args,items:[{question:d[1][0],answer:d[1][1],open:!0,links:[{start:d[1][1].indexOf("описании"),end:d[1][1].length,href:"/rooms/",newTab:!0}]}]},play:async({canvas:n})=>{const t=await n.findByRole("link",{name:/описании\s+номера/});await o(t).toBeVisible(),await o(t).toHaveAttribute("href","/rooms/"),await o(t).toHaveAttribute("target","_blank"),await o(t).toHaveAttribute("rel","noopener noreferrer")}},A={...g,tags:["!dev"],name:"Форматирование ответа",args:{...g.args,items:[{...g.args.items[0],bold:[{start:0,end:7}],italic:[{start:d[1][1].indexOf("описании"),end:d[1][1].length}]}]},play:async({canvas:n})=>{const t=await n.findByRole("link");await o(t.querySelector("em")).toBeVisible(),await o(n.getByText("Укажите",{selector:"strong"})).toBeVisible()}},h={tags:["!dev"],...q,name:"Открытый ответ",args:{...q.args,open:!0}},R=f(3),z=f(3,{secondOpen:!0}),v={tags:["!dev"],...q,name:"Только один ответ",...R,args:{...R.args,name:"booking",mode:"single",open:!0}},B={tags:["!dev"],...q,name:"Несколько ответов",...z,args:{...z.args,open:!0}},E={tags:["!dev"],...q,name:"Своя иконка",...f(1,{icon:"ui--downarrow--regular"})},de=`Документы
Паспорт
Страховка
Порядок оформления
Заполните анкету
Оплатите тур
Правила
Контакты`;function N(n,t){const e=de.indexOf(n);return{start:e,end:e+n.length,href:t}}const T={...g,name:"Документы и порядок оформления",args:{...u.args,items:[{question:"Как оформить тур?",open:!0,answer:de,lists:["","ul","ul","","ol","ol","plain","plain"],bold:[{start:10,end:17}],links:[N("Паспорт","/passport/"),N("Правила","/rules/"),N("Контакты","/contacts/")]}]},play:async n=>{await u.play(n);const t=n.canvasElement.querySelector("coral-accordion .coral-text-base");await o([...t.children].map(e=>e.localName)).toEqual(["p","ul","p","ol","ul"]),await o(t.querySelectorAll("li")).toHaveLength(6),await o(t.querySelector("li a strong")).toHaveTextContent("Паспорт"),await o(t.lastElementChild.style.listStyleType).toBe("none"),await o(t.lastElementChild.querySelectorAll("li > a")).toHaveLength(2),await o(t.lastElementChild.querySelector("a")).toHaveAttribute("href","/rules/"),await o(t.querySelector("ol")).toBeVisible()}},ve=["Example","Builder","LinkedAnswer","FormattedAnswer","Open","Single","Multi","CustomIcon","MixedLists"];var V,D,I;k.parameters={...k.parameters,docs:{...(V=k.parameters)==null?void 0:V.docs,source:{originalSource:`{
    name: 'Аккордеон',
    ...accordion(1),
    play: async ({ canvasElement, args }) => {
        const item = canvasElement.querySelector('coral-accordion');
        await item.updateComplete;
        await expect(item.shadowRoot.querySelector('details').open).toBe(args.open);
    },
}`,...(I=(D=k.parameters)==null?void 0:D.docs)==null?void 0:I.source}}};var M,F,j;u.parameters={...u.parameters,docs:{...(M=u.parameters)==null?void 0:M.docs,source:{originalSource:`{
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
            const answer = doc.createElement(row.lists ? 'div' : answerTag);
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
            await expect(item.querySelector('.coral-text-base').localName).toBe(expected[index].lists ? 'div' : answerTag);
            await expect(item.shadowRoot.querySelector('details').open).toBe(expected[index].open);
        }
    },
}`,...(j=(F=u.parameters)==null?void 0:F.docs)==null?void 0:j.source}}};var K,P,U;g.parameters={...g.parameters,docs:{...(K=g.parameters)==null?void 0:K.docs,source:{originalSource:`{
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
}`,...(U=(P=g.parameters)==null?void 0:P.docs)==null?void 0:U.source}}};var Y,G,J;A.parameters={...A.parameters,docs:{...(Y=A.parameters)==null?void 0:Y.docs,source:{originalSource:`{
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
}`,...(J=(G=A.parameters)==null?void 0:G.docs)==null?void 0:J.source}}};var Q,W,X;h.parameters={...h.parameters,docs:{...(Q=h.parameters)==null?void 0:Q.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...original,
    name: 'Открытый ответ',
    args: { ...original.args, open: true },
}`,...(X=(W=h.parameters)==null?void 0:W.docs)==null?void 0:X.source}}};var Z,$,ee;v.parameters={...v.parameters,docs:{...(Z=v.parameters)==null?void 0:Z.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...original,
    name: 'Только один ответ',
    ...group,
    args: { ...group.args, name: 'booking', mode: 'single', open: true },
}`,...(ee=($=v.parameters)==null?void 0:$.docs)==null?void 0:ee.source}}};var te,ne,ae;B.parameters={...B.parameters,docs:{...(te=B.parameters)==null?void 0:te.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...original,
    name: 'Несколько ответов',
    ...multiple,
    args: { ...multiple.args, open: true },
}`,...(ae=(ne=B.parameters)==null?void 0:ne.docs)==null?void 0:ae.source}}};var oe,re,se;E.parameters={...E.parameters,docs:{...(oe=E.parameters)==null?void 0:oe.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...original,
    name: 'Своя иконка',
    ...accordion(1, { icon: 'ui--downarrow--regular' }),
}`,...(se=(re=E.parameters)==null?void 0:re.docs)==null?void 0:se.source}}};var ie,ce,le;T.parameters={...T.parameters,docs:{...(ie=T.parameters)==null?void 0:ie.docs,source:{originalSource:`{
    ...LinkedAnswer,
    name: 'Документы и порядок оформления',
    args: { ...Builder.args, items: [{
        question: 'Как оформить тур?', open: true,
        answer: documents,
        lists: ['', 'ul', 'ul', '', 'ol', 'ol', 'plain', 'plain'],
        bold: [{ start: 10, end: 17 }],
        links: [
            documentLink('Паспорт', '/passport/'),
            documentLink('Правила', '/rules/'),
            documentLink('Контакты', '/contacts/'),
        ],
    }] },
    play: async context => {
        await Builder.play(context);
        const body = context.canvasElement.querySelector('coral-accordion .coral-text-base');
        await expect([...body.children].map(node => node.localName)).toEqual(['p', 'ul', 'p', 'ol', 'ul']);
        await expect(body.querySelectorAll('li')).toHaveLength(6);
        await expect(body.querySelector('li a strong')).toHaveTextContent('Паспорт');
        await expect(body.lastElementChild.style.listStyleType).toBe('none');
        await expect(body.lastElementChild.querySelectorAll('li > a')).toHaveLength(2);
        await expect(body.lastElementChild.querySelector('a')).toHaveAttribute('href', '/rules/');
        await expect(body.querySelector('ol')).toBeVisible();
    },
}`,...(le=(ce=T.parameters)==null?void 0:ce.docs)==null?void 0:le.source}}};export{u as Builder,E as CustomIcon,k as Example,A as FormattedAnswer,g as LinkedAnswer,T as MixedLists,B as Multi,h as Open,v as Single,ve as __namedExportsOrder,he as default};
