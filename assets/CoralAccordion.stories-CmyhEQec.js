import{s as oe}from"./iframe-DCVtY1mO.js";import{f as re,m as A,n as se}from"./builder-BV91Q9Qg.js";import{c as ie,a as ae,r as le}from"./component-DP6ePDGx.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-Che-UtNi.js";oe();const{expect:n,waitFor:ce}=__STORYBOOK_MODULE_TEST__,we={id:"coral-accordion",title:"Аккордеон и подсказки/Аккордеон",component:"coral-accordion",tags:["autodocs"],parameters:{docs:ie}},m=[["Когда лучше бронировать отдых?","Бронируйте заранее, чтобы выбрать подходящий отель и удобные даты вылета."],["Как выбрать номер для семьи?","Укажите возраст детей в поиске и сравните варианты размещения в описании номера."],["Где посмотреть, что входит в тур?","В карточке тура проверьте тип питания, условия перелёта и наличие трансфера."]];function y(a,e={}){const t={},c={icon:"Имя иконки",secondOpen:"Второй ответ открыт",open:a>1?"Первый ответ открыт":"Ответ открыт"};m.slice(0,a).forEach(([o,r],s)=>{t["question"+s]=o,t["answer"+s]=r,c["question"+s]="Вопрос "+(s+1),c["answer"+s]="Ответ "+(s+1)});const i=ae("coral-accordion",{...t,...e},c);return a===1?i.parameters.controls.exclude=["mode",i.argTypes.mode.name,"name",i.argTypes.name.name]:(i.argTypes.name.if={arg:"mode",eq:"single"},i.argTypes.secondOpen&&(i.argTypes.secondOpen.if={arg:"mode",eq:"multi"})),{...i,render:(o,r)=>le(o,r,s=>{a>1&&(s.setAttribute("mode",o.mode),o.mode==="single"&&!o.name.trim()&&s.setAttribute("name","booking"));for(let l=0;l<a;l++){const u=l?s.cloneNode(!0):s;u.querySelector('[slot="summary"]').textContent=o["question"+l].trim()||m[l][0],u.querySelector("p").textContent=o["answer"+l],l&&(u.toggleAttribute("open",l===1&&o.mode==="multi"&&o.secondOpen===!0),s.parentNode.append(`
`,u))}if(o.icon){const l=s.ownerDocument.createElement("coral-icon");l.slot="icon",l.setAttribute("icon",o.icon),l.setAttribute("icon-size","24px"),l.setAttribute("symbol-size","16px"),s.append("    ",l,`
`)}})}}const w={name:"Аккордеон",...y(1),play:async({canvasElement:a,userEvent:e,args:t})=>{const c=[...a.querySelectorAll("coral-accordion")];await Promise.all(c.map(r=>r.updateComplete));const i=c.map(r=>r.shadowRoot.querySelector("summary")),o=async(r,s)=>{await ce(()=>{n(i[r].parentElement.open).toBe(s),n(c[r].open).toBe(s),s&&n(c[r].querySelector("p")).toBeVisible()})};if(await o(0,t.open),t.icon&&await n(c[0].querySelector('[slot="icon"]')).toHaveAttribute("icon",t.icon),await e.click(i[0]),await o(0,!t.open),i[0].focus(),await e.keyboard("{Enter}"),await o(0,t.open),c.length>1){const r=t.mode==="multi"&&!!t.secondOpen;await o(1,r),r&&await e.click(i[1]),t.open||await e.click(i[0]),await e.click(i[1]),await o(1,!0),await o(0,t.mode==="multi"),r||await e.click(i[1]),c[0].open!==t.open&&await e.click(i[0]),await o(0,t.open),await o(1,r)}for(const r of i)r.blur()}},q={name:"Аккордеон",...y(1),play:async({canvasElement:a,args:e})=>{const t=a.querySelector("coral-accordion");await t.updateComplete,await n(t.shadowRoot.querySelector("details").open).toBe(e.open)}},g=ae("coral-accordion",{items:"",icon:""},{items:"Вопросы",icon:"Имя иконки"});delete g.args.open;g.argTypes.open={table:{disable:!0}};g.argTypes.items.control="object";g.argTypes.name.if={arg:"mode",eq:"single"};const p={...g,parameters:{controls:{disable:!0},coralBuilder:!0},name:"Конструктор",args:{...g.args,...A({}),name:"booking",items:m.map(([a,e])=>({question:a,answer:e,open:!1}))},render:re,play:async({canvasElement:a,args:e})=>{const t=[...a.querySelectorAll("coral-accordion")],c=se(e.items,e.mode);if(await n(t).toHaveLength(c.length),!t.length)return;const{questionTag:i,answerTag:o,wrapSection:r,gap:s}=A(e),l=t[0].parentElement;await n(l).toHaveClass("coral-flex-col","coral-gap-"+s),await n(l.parentElement.matches("section.corallium.coral-text-base")).toBe(r);for(const[u,b]of t.entries())await b.updateComplete,await n(b.querySelector('[slot="summary"]').localName).toBe(i),await n(b.querySelector(".coral-text-base").localName).toBe(c[u].lists?"div":o),await n(b.shadowRoot.querySelector("details").open).toBe(c[u].open)}},d={...p,tags:["!dev"],name:"Ссылка в ответе",parameters:g.parameters,args:{...p.args,items:[{question:m[1][0],answer:m[1][1],open:!0,links:[{start:m[1][1].indexOf("описании"),end:m[1][1].length,href:"/rooms/",newTab:!0}]}]},play:async({canvas:a})=>{const e=await a.findByRole("link",{name:/описании\s+номера/});await n(e).toBeVisible(),await n(e).toHaveAttribute("href","/rooms/"),await n(e).toHaveAttribute("target","_blank"),await n(e).toHaveAttribute("rel","noopener noreferrer")}},x={...d,tags:["!dev"],name:"Форматирование ответа",args:{...d.args,items:[{...d.args.items[0],bold:[{start:0,end:7}],italic:[{start:m[1][1].indexOf("описании"),end:m[1][1].length}]}]},play:async({canvas:a})=>{const e=await a.findByRole("link");await n(e.querySelector("em")).toBeVisible(),await n(a.getByText("Укажите",{selector:"strong"})).toBeVisible()}},f={tags:["!dev"],...w,name:"Открытый ответ",args:{...w.args,open:!0}},T=y(3),O=y(3,{secondOpen:!0}),S={tags:["!dev"],...w,name:"Только один ответ",...T,args:{...T.args,name:"booking",mode:"single",open:!0}},k={tags:["!dev"],...w,name:"Несколько ответов",...O,args:{...O.args,open:!0}},h={tags:["!dev"],...w,name:"Своя иконка",...y(1,{icon:"ui--downarrow--regular"})},ne=`Документы
Паспорт
Страховка
Порядок оформления
Заполните анкету
Оплатите тур
Правила
Контакты`;function v(a,e){const t=ne.indexOf(a);return{start:t,end:t+a.length,href:e}}const B={...d,name:"Документы и порядок оформления",args:{...p.args,items:[{question:"Как оформить тур?",open:!0,answer:ne,lists:["","ul","ul","","ol","ol","plain","plain"],bold:[{start:10,end:17}],links:[v("Паспорт","/passport/"),v("Правила","/rules/"),v("Контакты","/contacts/")]}]},play:async a=>{await p.play(a);const e=a.canvasElement.querySelector("coral-accordion .coral-text-base");await n([...e.children].map(t=>t.localName)).toEqual(["p","ul","p","ol","ul"]),await n(e.querySelectorAll("li")).toHaveLength(6),await n(e.querySelector("li a strong")).toHaveTextContent("Паспорт"),await n(e.lastElementChild.style.listStyleType).toBe("none"),await n(e.lastElementChild.querySelectorAll("li > a")).toHaveLength(2),await n(e.lastElementChild.querySelector("a")).toHaveAttribute("href","/rules/"),await n(e.querySelector("ol")).toBeVisible()}},ye=["Example","Builder","LinkedAnswer","FormattedAnswer","Open","Single","Multi","CustomIcon","MixedLists"];var C,E,H;q.parameters={...q.parameters,docs:{...(C=q.parameters)==null?void 0:C.docs,source:{originalSource:`{
    name: 'Аккордеон',
    ...accordion(1),
    play: async ({ canvasElement, args }) => {
        const item = canvasElement.querySelector('coral-accordion');
        await item.updateComplete;
        await expect(item.shadowRoot.querySelector('details').open).toBe(args.open);
    },
}`,...(H=(E=q.parameters)==null?void 0:E.docs)==null?void 0:H.source}}};var L,_,R;p.parameters={...p.parameters,docs:{...(L=p.parameters)==null?void 0:L.docs,source:{originalSource:`{
    ...builder,
    parameters: { controls: { disable: true }, coralBuilder: true },
    name: 'Конструктор',
    args: {
        ...builder.args, ...markupOptions({}), name: 'booking',
        items: questions.map(([question, answer]) => ({ question, answer, open: false })),
    },
    render: renderAccordion,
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
}`,...(R=(_=p.parameters)==null?void 0:_.docs)==null?void 0:R.source}}};var V,N,M;d.parameters={...d.parameters,docs:{...(V=d.parameters)==null?void 0:V.docs,source:{originalSource:`{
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
}`,...(M=(N=d.parameters)==null?void 0:N.docs)==null?void 0:M.source}}};var z,F,I;x.parameters={...x.parameters,docs:{...(z=x.parameters)==null?void 0:z.docs,source:{originalSource:`{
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
}`,...(I=(F=x.parameters)==null?void 0:F.docs)==null?void 0:I.source}}};var D,j,K;f.parameters={...f.parameters,docs:{...(D=f.parameters)==null?void 0:D.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...original,
    name: 'Открытый ответ',
    args: { ...original.args, open: true },
}`,...(K=(j=f.parameters)==null?void 0:j.docs)==null?void 0:K.source}}};var P,U,Y;S.parameters={...S.parameters,docs:{...(P=S.parameters)==null?void 0:P.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...original,
    name: 'Только один ответ',
    ...group,
    args: { ...group.args, name: 'booking', mode: 'single', open: true },
}`,...(Y=(U=S.parameters)==null?void 0:U.docs)==null?void 0:Y.source}}};var G,J,Q;k.parameters={...k.parameters,docs:{...(G=k.parameters)==null?void 0:G.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...original,
    name: 'Несколько ответов',
    ...multiple,
    args: { ...multiple.args, open: true },
}`,...(Q=(J=k.parameters)==null?void 0:J.docs)==null?void 0:Q.source}}};var W,X,Z;h.parameters={...h.parameters,docs:{...(W=h.parameters)==null?void 0:W.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...original,
    name: 'Своя иконка',
    ...accordion(1, { icon: 'ui--downarrow--regular' }),
}`,...(Z=(X=h.parameters)==null?void 0:X.docs)==null?void 0:Z.source}}};var $,ee,te;B.parameters={...B.parameters,docs:{...($=B.parameters)==null?void 0:$.docs,source:{originalSource:`{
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
}`,...(te=(ee=B.parameters)==null?void 0:ee.docs)==null?void 0:te.source}}};export{p as Builder,h as CustomIcon,q as Example,x as FormattedAnswer,d as LinkedAnswer,B as MixedLists,k as Multi,f as Open,S as Single,ye as __namedExportsOrder,we as default};
