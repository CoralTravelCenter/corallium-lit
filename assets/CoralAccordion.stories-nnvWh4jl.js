import{s as pe}from"./iframe-KJbaTiqL.js";import{c as me,r as ce,a as le}from"./component-DZJYgplx.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-BMigyZmU.js";function R(e,o){if(!Array.isArray(e))return[];let t=!1;return e.map(n=>{const s=(n==null?void 0:n.open)===!0&&(o!=="single"||!t);t||(t=s);const a=typeof(n==null?void 0:n.answer)=="string"?n.answer:"",r=de(a,n==null?void 0:n.links),i=z(n==null?void 0:n.bold,a.length),c=z(n==null?void 0:n.italic,a.length);return{question:typeof(n==null?void 0:n.question)=="string"?n.question:"",answer:a,...r.length?{links:r}:{},...i.length?{bold:i}:{},...c.length?{italic:c}:{},open:s}})}function ue(e){return typeof e!="string"||/[\s\\\u0000-\u001f]/u.test(e)?!1:/^mailto:/i.test(e)?/^mailto:[^@?#/]+@[^@?#/]+(?:\?.*)?$/i.test(e):/^tel:/i.test(e)?/^tel:\+?\d[\d().-]*$/i.test(e):/^(https?:\/\/[^/]|\/(?!\/)|\.{1,2}\/|[?#].)/i.test(e)&&URL.canParse(e,"https://example.org")}function de(e,o){var n;if(!Array.isArray(o))return[];const t=[];for(const s of o){const{start:a,end:r,href:i,newTab:c}=s??{};Number.isInteger(a)&&Number.isInteger(r)&&a>=(((n=t.at(-1))==null?void 0:n.end)??0)&&r>a&&r<=e.length&&e.slice(a,r).trim()&&ue(i)&&t.push({start:a,end:r,href:i,newTab:c===!0})}return t}function z(e,o){if(!Array.isArray(e))return[];const t=[];for(const{start:n,end:s}of e.filter(Boolean).sort((a,r)=>a.start-r.start)){if(!Number.isInteger(n)||!Number.isInteger(s)||n<0||n>=s||s>o)continue;const a=t.at(-1);a&&n<=a.end?a.end=Math.max(a.end,s):t.push({start:n,end:s})}return t}function ge(e,{answer:o,links:t=[],bold:n=[],italic:s=[]},a=!1){const r=e.ownerDocument;e.replaceChildren();function i(c,l,d,f){if(l>=d)return;if(!f.length){c.append(o.slice(l,d));return}const[[q,m],...A]=f;let x=l;for(const u of m){if(u.end<=l||u.start>=d)continue;i(c,x,u.start,A);const g=r.createElement(q);q==="a"&&!a&&(g.setAttribute("href",u.href),u.newTab&&(g.target="_blank",g.rel="noopener noreferrer")),x=Math.min(d,u.end),i(g,Math.max(l,u.start),x,A),c.append(g)}i(c,x,d,A)}i(e,0,o.length,[["a",t],["strong",n],["em",s]])}const we=["span","div","p","h1","h2","h3","h4","h5","h6"],fe=["p","div","span"],be=Array.from({length:17},(e,o)=>o*4);function _(e){return{questionTag:we.includes(e.questionTag)?e.questionTag:"span",answerTag:fe.includes(e.answerTag)?e.answerTag:"p",wrapSection:e.wrapSection!==!1,gap:be.includes(e.gap)?e.gap:12}}pe();const{expect:p,waitFor:ye}=__STORYBOOK_MODULE_TEST__,ke={id:"coral-accordion",title:"Аккордеон и подсказки/Аккордеон",component:"coral-accordion",tags:["autodocs"],parameters:{docs:me}},w=[["Когда лучше бронировать отдых?","Бронируйте заранее, чтобы выбрать подходящий отель и удобные даты вылета."],["Как выбрать номер для семьи?","Укажите возраст детей в поиске и сравните варианты размещения в описании номера."],["Где посмотреть, что входит в тур?","В карточке тура проверьте тип питания, условия перелёта и наличие трансфера."]];function S(e,o={}){const t={},n={icon:"Имя иконки",secondOpen:"Второй ответ открыт",open:e>1?"Первый ответ открыт":"Ответ открыт"};w.slice(0,e).forEach(([a,r],i)=>{t["question"+i]=a,t["answer"+i]=r,n["question"+i]="Вопрос "+(i+1),n["answer"+i]="Ответ "+(i+1)});const s=le("coral-accordion",{...t,...o},n);return e===1?s.parameters.controls.exclude=["mode",s.argTypes.mode.name,"name",s.argTypes.name.name]:(s.argTypes.name.if={arg:"mode",eq:"single"},s.argTypes.secondOpen&&(s.argTypes.secondOpen.if={arg:"mode",eq:"multi"})),{...s,render:(a,r)=>ce(a,r,i=>{e>1&&(i.setAttribute("mode",a.mode),a.mode==="single"&&!a.name.trim()&&i.setAttribute("name","booking"));for(let c=0;c<e;c++){const l=c?i.cloneNode(!0):i;l.querySelector('[slot="summary"]').textContent=a["question"+c].trim()||w[c][0],l.querySelector("p").textContent=a["answer"+c],c&&(l.toggleAttribute("open",c===1&&a.mode==="multi"&&a.secondOpen===!0),i.parentNode.append(`
`,l))}if(a.icon){const c=i.ownerDocument.createElement("coral-icon");c.slot="icon",c.setAttribute("icon",a.icon),c.setAttribute("icon-size","24px"),c.setAttribute("symbol-size","16px"),i.append("    ",c,`
`)}})}}const k={name:"Аккордеон",...S(1),play:async({canvasElement:e,userEvent:o,args:t})=>{const n=[...e.querySelectorAll("coral-accordion")];await Promise.all(n.map(r=>r.updateComplete));const s=n.map(r=>r.shadowRoot.querySelector("summary")),a=async(r,i)=>{await ye(()=>{p(s[r].parentElement.open).toBe(i),p(n[r].open).toBe(i),i&&p(n[r].querySelector("p")).toBeVisible()})};if(await a(0,t.open),t.icon&&await p(n[0].querySelector('[slot="icon"]')).toHaveAttribute("icon",t.icon),await o.click(s[0]),await a(0,!t.open),s[0].focus(),await o.keyboard("{Enter}"),await a(0,t.open),n.length>1){const r=t.mode==="multi"&&!!t.secondOpen;await a(1,r),r&&await o.click(s[1]),t.open||await o.click(s[0]),await o.click(s[1]),await a(1,!0),await a(0,t.mode==="multi"),r||await o.click(s[1]),n[0].open!==t.open&&await o.click(s[0]),await a(0,t.open),await a(1,r)}for(const r of s)r.blur()}},T={name:"Аккордеон",...S(1),play:async({canvasElement:e,args:o})=>{const t=e.querySelector("coral-accordion");await t.updateComplete,await p(t.shadowRoot.querySelector("details").open).toBe(o.open)}},y=le("coral-accordion",{items:"",icon:""},{items:"Вопросы",icon:"Имя иконки"});delete y.args.open;y.argTypes.open={table:{disable:!0}};y.argTypes.items.control="object";y.argTypes.name.if={arg:"mode",eq:"single"};const h={...y,parameters:{controls:{disable:!0},coralBuilder:!0},name:"Конструктор",args:{...y.args,..._({}),name:"booking",items:w.map(([e,o])=>({question:e,answer:o,open:!1}))},render:(e,o)=>ce(e,o,t=>{var q;const n=t.parentNode;if(t.remove(),t.setAttribute("mode",e.mode),e.mode==="single"?t.setAttribute("name",((q=e.name)==null?void 0:q.trim())||"booking"):t.removeAttribute("name"),e.icon){const m=t.ownerDocument.createElement("coral-icon");m.slot="icon",m.setAttribute("icon",e.icon),m.setAttribute("icon-size","24px"),m.setAttribute("symbol-size","16px"),t.append("    ",m,`
`)}const{questionTag:s,answerTag:a,wrapSection:r,gap:i}=_(e),c=t.ownerDocument,l=c.createElement("div");if(l.className="coral-flex-col coral-gap-"+i,r){const m=c.createElement("section");m.className="corallium coral-text-base",m.append(`
    `,l,`
`),n.append(m)}else n.append(l);const d=r?"    ":"",f=`
`+d+"    ";R(e.items,e.mode).forEach(m=>{const{question:A,open:x}=m,u=t.cloneNode(!0),g=c.createElement(s);g.slot="summary",g.className="coral-heading-20",g.textContent=A;const C=c.createElement(a);C.className="coral-text-base",ge(C,m);const H=u.querySelector('[slot="icon"]');u.replaceChildren(f+"    ",g,f+"    ",C),H&&u.append(f+"    ",H),u.append(f),u.toggleAttribute("open",x),l.append(f,u)}),l.append(`
`+d)}),play:async({canvasElement:e,args:o})=>{const t=[...e.querySelectorAll("coral-accordion")],n=R(o.items,o.mode);if(await p(t).toHaveLength(n.length),!t.length)return;const{questionTag:s,answerTag:a,wrapSection:r,gap:i}=_(o),c=t[0].parentElement;await p(c).toHaveClass("coral-flex-col","coral-gap-"+i),await p(c.parentElement.matches("section.corallium.coral-text-base")).toBe(r);for(const[l,d]of t.entries())await d.updateComplete,await p(d.querySelector('[slot="summary"]').localName).toBe(s),await p(d.querySelector(".coral-text-base").localName).toBe(a),await p(d.shadowRoot.querySelector("details").open).toBe(n[l].open)}},b={...h,tags:["!dev"],name:"Ссылка в ответе",parameters:y.parameters,args:{...h.args,items:[{question:w[1][0],answer:w[1][1],open:!0,links:[{start:w[1][1].indexOf("описании"),end:w[1][1].length,href:"/rooms/",newTab:!0}]}]},play:async({canvas:e})=>{const o=await e.findByRole("link",{name:/описании\s+номера/});await p(o).toBeVisible(),await p(o).toHaveAttribute("href","/rooms/"),await p(o).toHaveAttribute("target","_blank"),await p(o).toHaveAttribute("rel","noopener noreferrer")}},B={...b,tags:["!dev"],name:"Форматирование ответа",args:{...b.args,items:[{...b.args.items[0],bold:[{start:0,end:7}],italic:[{start:w[1][1].indexOf("описании"),end:w[1][1].length}]}]},play:async({canvas:e})=>{const o=await e.findByRole("link");await p(o.querySelector("em")).toBeVisible(),await p(e.getByText("Укажите",{selector:"strong"})).toBeVisible()}},v={tags:["!dev"],...k,name:"Открытый ответ",args:{...k.args,open:!0}},L=S(3),I=S(3,{secondOpen:!0}),E={tags:["!dev"],...k,name:"Только один ответ",...L,args:{...L.args,name:"booking",mode:"single",open:!0}},N={tags:["!dev"],...k,name:"Несколько ответов",...I,args:{...I.args,open:!0}},O={tags:["!dev"],...k,name:"Своя иконка",...S(1,{icon:"ui--downarrow--regular"})},Se=["Example","Builder","LinkedAnswer","FormattedAnswer","Open","Single","Multi","CustomIcon"];var D,V,M;T.parameters={...T.parameters,docs:{...(D=T.parameters)==null?void 0:D.docs,source:{originalSource:`{
    name: 'Аккордеон',
    ...accordion(1),
    play: async ({ canvasElement, args }) => {
        const item = canvasElement.querySelector('coral-accordion');
        await item.updateComplete;
        await expect(item.shadowRoot.querySelector('details').open).toBe(args.open);
    },
}`,...(M=(V=T.parameters)==null?void 0:V.docs)==null?void 0:M.source}}};var F,P,U;h.parameters={...h.parameters,docs:{...(F=h.parameters)==null?void 0:F.docs,source:{originalSource:`{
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
}`,...(U=(P=h.parameters)==null?void 0:P.docs)==null?void 0:U.source}}};var $,j,K;b.parameters={...b.parameters,docs:{...($=b.parameters)==null?void 0:$.docs,source:{originalSource:`{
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
}`,...(K=(j=b.parameters)==null?void 0:j.docs)==null?void 0:K.source}}};var Y,G,J;B.parameters={...B.parameters,docs:{...(Y=B.parameters)==null?void 0:Y.docs,source:{originalSource:`{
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
}`,...(J=(G=B.parameters)==null?void 0:G.docs)==null?void 0:J.source}}};var Q,W,X;v.parameters={...v.parameters,docs:{...(Q=v.parameters)==null?void 0:Q.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...original,
    name: 'Открытый ответ',
    args: { ...original.args, open: true },
}`,...(X=(W=v.parameters)==null?void 0:W.docs)==null?void 0:X.source}}};var Z,ee,ne;E.parameters={...E.parameters,docs:{...(Z=E.parameters)==null?void 0:Z.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...original,
    name: 'Только один ответ',
    ...group,
    args: { ...group.args, name: 'booking', mode: 'single', open: true },
}`,...(ne=(ee=E.parameters)==null?void 0:ee.docs)==null?void 0:ne.source}}};var te,ae,oe;N.parameters={...N.parameters,docs:{...(te=N.parameters)==null?void 0:te.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...original,
    name: 'Несколько ответов',
    ...multiple,
    args: { ...multiple.args, open: true },
}`,...(oe=(ae=N.parameters)==null?void 0:ae.docs)==null?void 0:oe.source}}};var re,se,ie;O.parameters={...O.parameters,docs:{...(re=O.parameters)==null?void 0:re.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...original,
    name: 'Своя иконка',
    ...accordion(1, { icon: 'ui--downarrow--regular' }),
}`,...(ie=(se=O.parameters)==null?void 0:se.docs)==null?void 0:ie.source}}};export{h as Builder,O as CustomIcon,T as Example,B as FormattedAnswer,b as LinkedAnswer,N as Multi,v as Open,E as Single,Se as __namedExportsOrder,ke as default};
