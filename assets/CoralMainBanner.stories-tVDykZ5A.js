import{v as we,c as ye,s as Se}from"./iframe-C0qRSwuW.js";import{c as fe,r as L,t as de,a as xe,e as N,f as H}from"./component-DNqJRoPj.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-Dyw7CV5F.js";Se();const{expect:n,waitFor:x}=__STORYBOOK_MODULE_TEST__,Te={id:"coral-main-banner",title:"Изображения и баннеры/Главный баннер",component:"coral-main-banner",tags:["autodocs"],parameters:{docs:fe}},W="https://b2ccdn.coral.ru/content/img/gid_po_otdyhu/banner_gorn_turkey_",me={wideSrc:H+".webp",tone:["light","dark"],narrowSrc:H+"_mo.webp",narrowTone:["dark","light"],heading:`Предновогодние
скидки`},E={eyebrow:"",caption:"",location:"",actionLabel:"",secondLabel:""};function A(r,t="light"){const e=xe("coral-main-banner",{theme:["light","dark","inherit"],...r});for(const[s,m]of Object.entries({"preface-width":"eyebrow","line-width":"heading","subline-width":"caption"}))e.argTypes[s].if={arg:m};const i=e.argTypes["line-weight"];i.if={arg:"heading"},i.options=[...i.options].sort((s,m)=>s-m),i.control={type:"select",labels:{300:"300 — Light",400:"400 — Regular",500:"500 — Medium",600:"600 — SemiBold",700:"700 — Bold",800:"800 — ExtraBold"}},e.args.theme=t,e.argTypes.narrowTone&&(e.argTypes.narrowTone.if={arg:"narrowSrc"});for(const s of["lightSrc","lightTone","darkSrc","darkTone"])e.argTypes[s]&&(e.argTypes[s].if={arg:"theme",neq:s.startsWith("light")?"dark":"light"});e.argTypes.theme.control={type:"select",labels:{light:"Светлая",dark:"Тёмная",inherit:"Для 2 тем"}};const a={type:"select",labels:{dark:"Тёмный фон, светлый текст",light:"Светлый фон, тёмный текст"}};for(const s of["tone","narrowTone","lightTone","darkTone"])e.argTypes[s]&&(e.argTypes[s].control=a);return e}function ge(r,t,e=!1){var h;const i=o=>r.ownerDocument.createElement(o);for(const o of r.querySelectorAll("coral-image")){if(t.theme!=="inherit"&&!o.slot.endsWith("-"+t.theme)){((h=o.nextSibling)==null?void 0:h.nodeType)===Node.TEXT_NODE&&o.nextSibling.remove(),o.remove();continue}const c=o.slot.endsWith("-dark");if(o.setAttribute("src",t.wideSrc??(c?t.darkSrc:t.lightSrc)),o.setAttribute("tone",t.tone??(c?t.darkTone:t.lightTone)),t.narrowSrc!==""){const l=o.cloneNode();l.slot=o.slot.replace("wide","phone"),t.narrowSrc&&(l.setAttribute("src",t.narrowSrc),l.setAttribute("tone",t.narrowTone)),o.before(l,`
    `)}}const a=r.querySelector('[slot="line"]');a.replaceChildren();for(const[o,c]of t.heading.split(`
`).entries())o&&a.append(i("br")),a.append(c);if(t.eyebrow){const o=i("span");o.slot="preface",o.textContent=t.eyebrow,a.before(o,`
    `)}t.heading||a.remove();function s(o,c,l){const p=i(o);return p.slot=c,p.textContent=l,r.append("    ",p,`
`),p}t.caption&&s("p","subline",t.caption),t.location&&s("span","geotag",t.location);const m=[t.actionLabel,t.secondLabel].filter(Boolean);if(m.length){const o=s("coral-button-group","actions","");(e||m.length>1)&&o.setAttribute("trait","pale");for(const[c,l]of m.entries()){const p=i("coral-button");m.length>1&&c===0&&p.setAttribute("primary","");const d=i(e?"a":"button");e?(p.setAttribute("trait","pale"),d.setAttribute("href","#hotels")):d.type="button",d.textContent=l,p.append(d),o.append(`
        `,p)}o.append(`
    `)}}async function ue(r,t){const e=t.heading?t["line-weight"]:600;await n(r.getAttribute("line-weight")).toBe(e===600?null:String(e)),await n(getComputedStyle(r.shadowRoot.querySelector('[part="stack"]')).overflow).toBe("clip");for(const[i,a]of[["preface",t.eyebrow],["line",t.heading],["subline",t.caption]]){const s=i+"-width",m=String(t[s]??"").split("/").map(Number),h=l=>Number.isFinite(l)&&l>0,o=a&&m.some(h);await n(r.getAttribute(s)).toBe(o?t[s]:null);const c=r.querySelector(`[slot="${i}"]`);c&&await x(()=>{const l=r.shadowRoot.querySelector('[part~="root"]').getBoundingClientRect().width,p=we.filter(u=>l>=ye[u]).length-1;if(i==="line"){n(c.tagName).toBe("H1");const u=getComputedStyle(c);n(u.fontWeight).toBe(String(e));const g=parseFloat(u.fontSize);n([28,32,40,56]).toContain(g),n(g).toBeLessThanOrEqual([28,32,40,40,56][p]),n(u.lineHeight).toBe(g+8+"px")}const d=m[p]??m.at(-1);n(getComputedStyle(c).maxWidth==="none").toBe(!h(d))})}}const b={name:"Главный баннер",...A({...me,...E}),render:(r,t)=>L(r,t,ge),play:async({canvasElement:r,canvas:t,args:e,globals:i})=>{e=de(e,i);const a=r.querySelector("coral-main-banner");await a.updateComplete,await ue(a,e);const s={preface:e.eyebrow,line:e.heading,subline:e.caption,geotag:e.location};for(const[d,u]of Object.entries(s)){const g=a.querySelector(`[slot="${d}"]`);u?(await n(g).toBeVisible(),await n(g.textContent).toBe(d==="line"?u.replaceAll(`
`,""):u)):await n(g).toBeNull()}await n(a.querySelector("coral-image[style]")).toBeNull();const m=e.theme==="inherit"?["light","dark"]:[e.theme],h=e.narrowSrc===""?["wide"]:["phone","wide"];await n(a.getAttribute("theme")).toBe(e.theme==="inherit"?null:e.theme),await n([...a.querySelectorAll("coral-image")].map(d=>d.slot)).toEqual(m.flatMap(d=>h.map(u=>`visual-${u}-${d}`)));const o=a.shadowRoot.querySelector('[part="wording"]'),c=a.shadowRoot.querySelector('[part~="root"]'),l=!!e.narrowSrc&&c.getBoundingClientRect().width<608;await x(()=>{const d=a.shadowRoot.querySelector('[part="visual"] slot').assignedElements()[0],u=d.slot.endsWith("-dark")?e.darkSrc:e.lightSrc,g=d.slot.endsWith("-dark")?e.darkTone:e.lightTone,R=l?e.narrowTone:e.tone??g;n(d.getAttribute("src")).toBe(l?e.narrowSrc:e.wideSrc??u),n(d.getAttribute("tone")).toBe(R),n(o).toHaveClass(R==="dark"?"light":"dark")});const p=a.querySelectorAll("button, a");await n([...p].map(d=>d.textContent)).toEqual([e.actionLabel,e.secondLabel].filter(Boolean));for(const d of p)await n(d).toBeVisible();await n(t.getByText("Скопировать")).toBeVisible()}},y={tags:["!dev"],...b,name:"Надзаголовок и пояснение",args:{...b.args,eyebrow:"Отдых в России",caption:"Зимние каникулы в горах"}},S={tags:["!dev"],...b,name:"Геометка на баннере",args:{...y.args,location:"Красная Поляна"}},f={tags:["!dev"],...b,name:"Одна кнопка",args:{...S.args,actionLabel:"Найти тур"}},B={tags:["!dev"],...b,name:"Две кнопки",args:{...f.args,secondLabel:"Выбрать отель"}},q={...b,name:"Разные фото для каждой темы",...A({lightSrc:W+"6.webp",lightTone:["light","dark"],darkSrc:W+"7.webp",darkTone:["dark","light"],...E,eyebrow:"Турция",heading:"В горы"},"inherit")},v={...b,...A({...me,"line-width":"0 / 18 / 24",caption:"Лучшие предложения на отдых до конца года",actionLabel:"Выбрать тур"}),name:"Адаптивное фото и текст",render:(r,t)=>L(r,t,(e,i)=>ge(e,i,!0))},C=A({src:N["coral-image"].controls.src,alt:N["coral-image"].controls.alt,heading:"Отдых на побережье Сочи",caption:"Выберите отель у моря и даты поездки",actionLabel:"Выбрать тур"},"inherit"),w={name:"NLP — одна фотография",...C,parameters:{controls:{...C.parameters.controls,exclude:["theme",C.argTypes.theme.name,"preface-width",C.argTypes["preface-width"].name]},exampleHtml:`<coral-main-banner variant="nlp">
    <coral-image slot="visual"></coral-image>
    <h1 slot="line"></h1>
    <p slot="subline"></p>
    <coral-button slot="actions" size="medium / medium / large"><button type="button"></button></coral-button>
</coral-main-banner>`},render:(r,t)=>L(r,t,e=>{const i=e.querySelector("coral-image");i.setAttribute("src",r.src),i.setAttribute("alt",r.alt),e.querySelector('[slot="line"]').textContent=r.heading;const a=e.querySelector('[slot="subline"]');r.caption?a.textContent=r.caption:a.remove();const s=e.querySelector('[slot="actions"]');r.actionLabel?s.querySelector("button").textContent=r.actionLabel:s.remove()}),play:async({canvasElement:r,canvas:t,args:e,globals:i})=>{var l,p;e=de(e,i);const a=r.querySelector("coral-main-banner");await a.updateComplete,await ue(a,e),await n(a.variant).toBe("nlp"),await n(a.querySelectorAll("coral-image")).toHaveLength(1);const s=a.shadowRoot,[m]=s.querySelector('slot[name="visual"]').assignedElements();await n(m).toHaveAttribute("src",e.src),await n(m).toHaveAttribute("alt",e.alt),await n(((l=a.querySelector('[slot="subline"]'))==null?void 0:l.textContent)??"").toBe(e.caption),await n(((p=a.querySelector("button"))==null?void 0:p.textContent)??"").toBe(e.actionLabel);const h=s.querySelector('[part="info"]').getBoundingClientRect(),o=s.querySelector('[part="visual"]').getBoundingClientRect(),c=s.querySelector('[part="stack"]').getBoundingClientRect().width>=864;await n(c?o.left>=h.right:o.top>=h.bottom).toBe(!0),await n(t.getByText("Скопировать")).toBeVisible()}},he="Путешествие на подводной лодке в Хургаде: полный гид, история и советы для путешественников";async function be({canvasElement:r}){const t=r.querySelector("coral-main-banner"),e=t.closest(".demo"),i=t.querySelector('h1[slot="line"]'),a=i.innerHTML;await t.ownerDocument.fonts.ready;const s=()=>t.shadowRoot.querySelector(".line-copy")??i,m=h=>{const o=document.createTreeWalker(h,NodeFilter.SHOW_TEXT);for(let c=o.nextNode();c;c=o.nextNode())for(const l of c.textContent.matchAll(/[\p{L}\p{N}]+/gu)){const p=document.createRange();p.setStart(c,l.index),p.setEnd(c,l.index+l[0].length);const d=[...p.getClientRects()].filter(g=>g.width&&g.height),u=h.getBoundingClientRect();if(d.some(g=>g.left<u.left-1||g.right>u.right+1||Math.abs(g.top+g.bottom-(d[0].top+d[0].bottom))>Math.min(g.height,d[0].height)))return!1}return!0};try{for(const o of[390,700,1100,1370,390])e.style.width=o+"px",e.style.maxWidth="none",await new Promise(c=>requestAnimationFrame(()=>requestAnimationFrame(c))),await x(()=>{const c=s(),l=parseFloat(getComputedStyle(c).fontSize);n([28,32,40,56]).toContain(l),n(getComputedStyle(c).lineHeight).toBe(l+8+"px"),n(m(c)).toBe(!0),n(i.innerHTML).toBe(a),n(t.shadowRoot.querySelector('[part~="root"]').getBoundingClientRect().width).toBeLessThanOrEqual(e.getBoundingClientRect().width);const p=t.shadowRoot.querySelector(".line-copy");p&&(n(p).toHaveAttribute("aria-hidden","true"),n(p.inert).toBe(!0),n(p.querySelector("[id], a, button, [tabindex]")).toBeNull(),n(l).toBe(28))});i.textContent="Море",e.style.width="1370px",await x(()=>{n(getComputedStyle(i).fontSize).toBe("56px"),n(t.shadowRoot.querySelector(".line-copy")).toBeNull()});const h=t.nextSibling;t.remove(),i.innerHTML=a,e.insertBefore(t,h),await t.updateComplete,await x(()=>n(m(s())).toBe(!0))}finally{i.innerHTML=a,e.style.removeProperty("width"),e.style.removeProperty("max-width")}}const T={...b,name:"Проверка подбора заголовка",tags:["!dev"],args:{...b.args,...E,heading:he},play:be},k={...w,name:"Проверка подбора заголовка NLP",tags:["!dev"],args:{...w.args,heading:he,caption:"",actionLabel:""},play:be},ke=["Example","Wording","Geotag","OneAction","TwoActions","Themes","Responsive","Nlp","FitCheck","NlpFitCheck"];var F,_,O;b.parameters={...b.parameters,docs:{...(F=b.parameters)==null?void 0:F.docs,source:{originalSource:`{
    name: 'Главный баннер',
    ...bannerControls({ ...campaign, ...details }),
    render: (args, context) => renderComponent(args, context, prepareBanner),
    play: async ({ canvasElement, canvas, args, globals }) => {
        args = typographyArgs(args, globals);
        const banner = canvasElement.querySelector('coral-main-banner');
        await banner.updateComplete;
        await checkWidths(banner, args);
        const slots = { preface: args.eyebrow, line: args.heading, subline: args.caption, geotag: args.location };
        for (const [slot, text] of Object.entries(slots)) {
            const element = banner.querySelector(\`[slot="\${slot}"]\`);
            if (text) {
                await expect(element).toBeVisible();
                await expect(element.textContent).toBe(slot === 'line' ? text.replaceAll('\\n', '') : text);
            } else await expect(element).toBeNull();
        }
        await expect(banner.querySelector('coral-image[style]')).toBeNull();
        const themes = args.theme === 'inherit' ? ['light', 'dark'] : [args.theme];
        const sizes = args.narrowSrc === '' ? ['wide'] : ['phone', 'wide'];
        await expect(banner.getAttribute('theme')).toBe(args.theme === 'inherit' ? null : args.theme);
        await expect([...banner.querySelectorAll('coral-image')].map(image => image.slot))
            .toEqual(themes.flatMap(theme => sizes.map(size => \`visual-\${size}-\${theme}\`)));
        const wording = banner.shadowRoot.querySelector('[part="wording"]');
        const root = banner.shadowRoot.querySelector('[part~="root"]');
        const phone = Boolean(args.narrowSrc) && root.getBoundingClientRect().width < 608;
        await waitFor(() => {
            const image = banner.shadowRoot.querySelector('[part="visual"] slot').assignedElements()[0];
            const themedSrc = image.slot.endsWith('-dark') ? args.darkSrc : args.lightSrc;
            const themedTone = image.slot.endsWith('-dark') ? args.darkTone : args.lightTone;
            const tone = phone ? args.narrowTone : args.tone ?? themedTone;
            expect(image.getAttribute('src')).toBe(phone ? args.narrowSrc : args.wideSrc ?? themedSrc);
            expect(image.getAttribute('tone')).toBe(tone);
            expect(wording).toHaveClass(tone === 'dark' ? 'light' : 'dark');
        });
        const actions = banner.querySelectorAll('button, a');
        await expect([...actions].map(action => action.textContent)).toEqual([args.actionLabel, args.secondLabel].filter(Boolean));
        for (const action of actions) await expect(action).toBeVisible();
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(O=(_=b.parameters)==null?void 0:_.docs)==null?void 0:O.source}}};var z,M,V;y.parameters={...y.parameters,docs:{...(z=y.parameters)==null?void 0:z.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Надзаголовок и пояснение',
    args: { ...Example.args, eyebrow: 'Отдых в России', caption: 'Зимние каникулы в горах' },
}`,...(V=(M=y.parameters)==null?void 0:M.docs)==null?void 0:V.source}}};var P,$,D;S.parameters={...S.parameters,docs:{...(P=S.parameters)==null?void 0:P.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Геометка на баннере',
    args: { ...Wording.args, location: 'Красная Поляна' },
}`,...(D=($=S.parameters)==null?void 0:$.docs)==null?void 0:D.source}}};var j,G,K;f.parameters={...f.parameters,docs:{...(j=f.parameters)==null?void 0:j.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Одна кнопка',
    args: { ...Geotag.args, actionLabel: 'Найти тур' },
}`,...(K=(G=f.parameters)==null?void 0:G.docs)==null?void 0:K.source}}};var X,U,Y;B.parameters={...B.parameters,docs:{...(X=B.parameters)==null?void 0:X.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Две кнопки',
    args: { ...OneAction.args, secondLabel: 'Выбрать отель' },
}`,...(Y=(U=B.parameters)==null?void 0:U.docs)==null?void 0:Y.source}}};var I,J,Q;q.parameters={...q.parameters,docs:{...(I=q.parameters)==null?void 0:I.docs,source:{originalSource:`{
    ...Example,
    name: 'Разные фото для каждой темы',
    ...bannerControls({
        lightSrc: mountains + '6.webp', lightTone: ['light', 'dark'],
        darkSrc: mountains + '7.webp', darkTone: ['dark', 'light'],
        ...details, eyebrow: 'Турция', heading: 'В горы',
    }, 'inherit'),
}`,...(Q=(J=q.parameters)==null?void 0:J.docs)==null?void 0:Q.source}}};var Z,ee,te;v.parameters={...v.parameters,docs:{...(Z=v.parameters)==null?void 0:Z.docs,source:{originalSource:`{
    ...Example,
    ...bannerControls({
        ...campaign, 'line-width': '0 / 18 / 24', caption: 'Лучшие предложения на отдых до конца года', actionLabel: 'Выбрать тур',
    }),
    name: 'Адаптивное фото и текст',
    render: (args, context) => renderComponent(args, context, (banner, values) => prepareBanner(banner, values, true)),
}`,...(te=(ee=v.parameters)==null?void 0:ee.docs)==null?void 0:te.source}}};var ne,oe,ae;w.parameters={...w.parameters,docs:{...(ne=w.parameters)==null?void 0:ne.docs,source:{originalSource:`{
    name: 'NLP — одна фотография',
    ...nlp,
    parameters: {
        controls: { ...nlp.parameters.controls, exclude: ['theme', nlp.argTypes.theme.name, 'preface-width', nlp.argTypes['preface-width'].name] },
        exampleHtml: \`<coral-main-banner variant="nlp">
    <coral-image slot="visual"></coral-image>
    <h1 slot="line"></h1>
    <p slot="subline"></p>
    <coral-button slot="actions" size="medium / medium / large"><button type="button"></button></coral-button>
</coral-main-banner>\`,
    },
    render: (args, context) => renderComponent(args, context, banner => {
        const image = banner.querySelector('coral-image');
        image.setAttribute('src', args.src);
        image.setAttribute('alt', args.alt);
        banner.querySelector('[slot="line"]').textContent = args.heading;
        const caption = banner.querySelector('[slot="subline"]');
        if (args.caption) caption.textContent = args.caption;
        else caption.remove();
        const action = banner.querySelector('[slot="actions"]');
        if (args.actionLabel) action.querySelector('button').textContent = args.actionLabel;
        else action.remove();
    }),
    play: async ({ canvasElement, canvas, args, globals }) => {
        args = typographyArgs(args, globals);
        const banner = canvasElement.querySelector('coral-main-banner');
        await banner.updateComplete;
        await checkWidths(banner, args);
        await expect(banner.variant).toBe('nlp');
        await expect(banner.querySelectorAll('coral-image')).toHaveLength(1);
        const root = banner.shadowRoot;
        const [image] = root.querySelector('slot[name="visual"]').assignedElements();
        await expect(image).toHaveAttribute('src', args.src);
        await expect(image).toHaveAttribute('alt', args.alt);
        await expect(banner.querySelector('[slot="subline"]')?.textContent ?? '').toBe(args.caption);
        await expect(banner.querySelector('button')?.textContent ?? '').toBe(args.actionLabel);
        const info = root.querySelector('[part="info"]').getBoundingClientRect();
        const photo = root.querySelector('[part="visual"]').getBoundingClientRect();
        const wide = root.querySelector('[part="stack"]').getBoundingClientRect().width >= 864;
        await expect(wide ? photo.left >= info.right : photo.top >= info.bottom).toBe(true);
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(ae=(oe=w.parameters)==null?void 0:oe.docs)==null?void 0:ae.source}}};var re,ie,se;T.parameters={...T.parameters,docs:{...(re=T.parameters)==null?void 0:re.docs,source:{originalSource:`{
    ...Example,
    name: 'Проверка подбора заголовка',
    tags: ['!dev'],
    args: { ...Example.args, ...details, heading: fitHeading },
    play: checkFit,
}`,...(se=(ie=T.parameters)==null?void 0:ie.docs)==null?void 0:se.source}}};var ce,le,pe;k.parameters={...k.parameters,docs:{...(ce=k.parameters)==null?void 0:ce.docs,source:{originalSource:`{
    ...Nlp,
    name: 'Проверка подбора заголовка NLP',
    tags: ['!dev'],
    args: { ...Nlp.args, heading: fitHeading, caption: '', actionLabel: '' },
    play: checkFit,
}`,...(pe=(le=k.parameters)==null?void 0:le.docs)==null?void 0:pe.source}}};export{b as Example,T as FitCheck,S as Geotag,w as Nlp,k as NlpFitCheck,f as OneAction,v as Responsive,q as Themes,B as TwoActions,y as Wording,ke as __namedExportsOrder,Te as default};
