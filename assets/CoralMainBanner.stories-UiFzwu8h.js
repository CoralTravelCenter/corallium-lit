import{v as we,c as ye,s as Se}from"./iframe-wlBBHLeI.js";import{c as fe,r as L,t as de,a as xe,e as N,f as W}from"./component-C8SQkIPK.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-Bdv5RMOH.js";Se();const{expect:n,waitFor:w}=__STORYBOOK_MODULE_TEST__,Te={id:"coral-main-banner",title:"Изображения и баннеры/Главный баннер",component:"coral-main-banner",tags:["autodocs"],parameters:{docs:fe}},H="https://b2ccdn.coral.ru/content/img/gid_po_otdyhu/banner_gorn_turkey_",me={wideSrc:W+".webp",tone:["light","dark"],narrowSrc:W+"_mo.webp",narrowTone:["dark","light"],heading:`Предновогодние
скидки`},E={eyebrow:"",caption:"",location:"",actionLabel:"",secondLabel:""};function A(i,t="light"){const e=xe("coral-main-banner",{theme:["light","dark","inherit"],...i});for(const[s,m]of Object.entries({"preface-width":"eyebrow","line-width":"heading","subline-width":"caption"}))e.argTypes[s].if={arg:m};const o=e.argTypes["line-weight"];o.if={arg:"heading"},o.options=[...o.options].sort((s,m)=>s-m),o.control={type:"select",labels:{300:"300 — Light",400:"400 — Regular",500:"500 — Medium",600:"600 — SemiBold",700:"700 — Bold",800:"800 — ExtraBold"}},e.args.theme=t,e.argTypes.narrowTone&&(e.argTypes.narrowTone.if={arg:"narrowSrc"});for(const s of["lightSrc","lightTone","darkSrc","darkTone"])e.argTypes[s]&&(e.argTypes[s].if={arg:"theme",neq:s.startsWith("light")?"dark":"light"});e.argTypes.theme.control={type:"select",labels:{light:"Светлая",dark:"Тёмная",inherit:"Для 2 тем"}};const r={type:"select",labels:{dark:"Тёмный фон, светлый текст",light:"Светлый фон, тёмный текст"}};for(const s of["tone","narrowTone","lightTone","darkTone"])e.argTypes[s]&&(e.argTypes[s].control=r);return e}function ge(i,t,e=!1){var h;const o=a=>i.ownerDocument.createElement(a);for(const a of i.querySelectorAll("coral-image")){if(t.theme!=="inherit"&&!a.slot.endsWith("-"+t.theme)){((h=a.nextSibling)==null?void 0:h.nodeType)===Node.TEXT_NODE&&a.nextSibling.remove(),a.remove();continue}const c=a.slot.endsWith("-dark");if(a.setAttribute("src",t.wideSrc??(c?t.darkSrc:t.lightSrc)),a.setAttribute("tone",t.tone??(c?t.darkTone:t.lightTone)),t.narrowSrc!==""){const l=a.cloneNode();l.slot=a.slot.replace("wide","phone"),t.narrowSrc&&(l.setAttribute("src",t.narrowSrc),l.setAttribute("tone",t.narrowTone)),a.before(l,`
    `)}}const r=i.querySelector('[slot="line"]');r.replaceChildren();for(const[a,c]of t.heading.split(`
`).entries())a&&r.append(o("br")),r.append(c);if(t.eyebrow){const a=o("span");a.slot="preface",a.textContent=t.eyebrow,r.before(a,`
    `)}t.heading||r.remove();function s(a,c,l){const p=o(a);return p.slot=c,p.textContent=l,i.append("    ",p,`
`),p}t.caption&&s("p","subline",t.caption),t.location&&s("span","geotag",t.location);const m=[t.actionLabel,t.secondLabel].filter(Boolean);if(m.length){const a=s("coral-button-group","actions","");(e||m.length>1)&&a.setAttribute("trait","pale");for(const[c,l]of m.entries()){const p=o("coral-button");m.length>1&&c===0&&p.setAttribute("primary","");const d=o(e?"a":"button");e?(p.setAttribute("trait","pale"),d.setAttribute("href","#hotels")):d.type="button",d.textContent=l,p.append(d),a.append(`
        `,p)}a.append(`
    `)}}async function ue(i,t){const e=t.heading?t["line-weight"]:600;await n(i.getAttribute("line-weight")).toBe(e===600?null:String(e)),await n(getComputedStyle(i.shadowRoot.querySelector('[part="stack"]')).overflow).toBe("clip");for(const[o,r]of[["preface",t.eyebrow],["line",t.heading],["subline",t.caption]]){const s=o+"-width",m=String(t[s]??"").split("/").map(Number),h=l=>Number.isFinite(l)&&l>0,a=r&&m.some(h);await n(i.getAttribute(s)).toBe(a?t[s]:null);const c=i.querySelector(`[slot="${o}"]`);c&&await w(()=>{const l=i.shadowRoot.querySelector('[part~="root"]').getBoundingClientRect().width,p=we.filter(u=>l>=ye[u]).length-1;if(o==="line"){n(c.tagName).toBe("H1");const u=getComputedStyle(c);n(u.fontWeight).toBe(String(e));const g=parseFloat(u.fontSize);n([28,32,40,56]).toContain(g),n(g).toBeLessThanOrEqual([28,32,40,40,56][p]),n(u.lineHeight).toBe(g+8+"px")}const d=m[p]??m.at(-1);n(getComputedStyle(c).maxWidth==="none").toBe(!h(d))})}}const b={name:"Главный баннер",...A({...me,...E}),render:(i,t)=>L(i,t,ge),play:async({canvasElement:i,canvas:t,args:e,globals:o})=>{e=de(e,o);const r=i.querySelector("coral-main-banner");await r.updateComplete,await ue(r,e);const s={preface:e.eyebrow,line:e.heading,subline:e.caption,geotag:e.location};for(const[d,u]of Object.entries(s)){const g=r.querySelector(`[slot="${d}"]`);u?(await n(g).toBeVisible(),await n(g.textContent).toBe(d==="line"?u.replaceAll(`
`,""):u)):await n(g).toBeNull()}await n(r.querySelector("coral-image[style]")).toBeNull();const m=e.theme==="inherit"?["light","dark"]:[e.theme],h=e.narrowSrc===""?["wide"]:["phone","wide"];await n(r.getAttribute("theme")).toBe(e.theme==="inherit"?null:e.theme),await n([...r.querySelectorAll("coral-image")].map(d=>d.slot)).toEqual(m.flatMap(d=>h.map(u=>`visual-${u}-${d}`)));const a=r.shadowRoot.querySelector('[part="wording"]'),c=r.shadowRoot.querySelector('[part~="root"]'),l=!!e.narrowSrc&&c.getBoundingClientRect().width<608;await w(()=>{const d=r.shadowRoot.querySelector('[part="visual"] slot').assignedElements()[0],u=d.slot.endsWith("-dark")?e.darkSrc:e.lightSrc,g=d.slot.endsWith("-dark")?e.darkTone:e.lightTone,R=l?e.narrowTone:e.tone??g;n(d.getAttribute("src")).toBe(l?e.narrowSrc:e.wideSrc??u),n(d.getAttribute("tone")).toBe(R),n(a).toHaveClass(R==="dark"?"light":"dark")});const p=r.querySelectorAll("button, a");await n([...p].map(d=>d.textContent)).toEqual([e.actionLabel,e.secondLabel].filter(Boolean));for(const d of p)await n(d).toBeVisible();await n(t.getByText("Скопировать")).toBeVisible()}},S={tags:["!dev"],...b,name:"Надзаголовок и пояснение",args:{...b.args,eyebrow:"Отдых в России",caption:"Зимние каникулы в горах"}},f={tags:["!dev"],...b,name:"Геометка на баннере",args:{...S.args,location:"Красная Поляна"}},x={tags:["!dev"],...b,name:"Одна кнопка",args:{...f.args,actionLabel:"Найти тур"}},B={tags:["!dev"],...b,name:"Две кнопки",args:{...x.args,secondLabel:"Выбрать отель"}},q={...b,name:"Разные фото для каждой темы",...A({lightSrc:H+"6.webp",lightTone:["light","dark"],darkSrc:H+"7.webp",darkTone:["dark","light"],...E,eyebrow:"Турция",heading:"В горы"},"inherit")},v={...b,...A({...me,"line-width":"0 / 18 / 24",caption:"Лучшие предложения на отдых до конца года",actionLabel:"Выбрать тур"}),name:"Адаптивное фото и текст",render:(i,t)=>L(i,t,(e,o)=>ge(e,o,!0))},C=A({src:N["coral-image"].controls.src,alt:N["coral-image"].controls.alt,heading:"Отдых на побережье Сочи",caption:"Выберите отель у моря и даты поездки",actionLabel:"Выбрать тур"},"inherit"),y={name:"NLP — одна фотография",...C,parameters:{controls:{...C.parameters.controls,exclude:["theme",C.argTypes.theme.name,"preface-width",C.argTypes["preface-width"].name]},exampleHtml:`<coral-main-banner variant="nlp">
    <coral-image slot="visual"></coral-image>
    <h1 slot="line"></h1>
    <p slot="subline"></p>
    <coral-button slot="actions" size="medium / medium / large"><button type="button"></button></coral-button>
</coral-main-banner>`},render:(i,t)=>L(i,t,e=>{const o=e.querySelector("coral-image");o.setAttribute("src",i.src),o.setAttribute("alt",i.alt),e.querySelector('[slot="line"]').textContent=i.heading;const r=e.querySelector('[slot="subline"]');i.caption?r.textContent=i.caption:r.remove();const s=e.querySelector('[slot="actions"]');i.actionLabel?s.querySelector("button").textContent=i.actionLabel:s.remove()}),play:async({canvasElement:i,canvas:t,args:e,globals:o})=>{var l,p;e=de(e,o);const r=i.querySelector("coral-main-banner");await r.updateComplete,await ue(r,e),await n(r.variant).toBe("nlp"),await n(r.querySelectorAll("coral-image")).toHaveLength(1);const s=r.shadowRoot,[m]=s.querySelector('slot[name="visual"]').assignedElements();await n(m).toHaveAttribute("src",e.src),await n(m).toHaveAttribute("alt",e.alt),await n(((l=r.querySelector('[slot="subline"]'))==null?void 0:l.textContent)??"").toBe(e.caption),await n(((p=r.querySelector("button"))==null?void 0:p.textContent)??"").toBe(e.actionLabel);const h=s.querySelector('[part="info"]').getBoundingClientRect(),a=s.querySelector('[part="visual"]').getBoundingClientRect(),c=s.querySelector('[part="stack"]').getBoundingClientRect().width>=864;await n(c?a.left>=h.right:a.top>=h.bottom).toBe(!0),await n(t.getByText("Скопировать")).toBeVisible()}},he="Путешествие на подводной лодке в Хургаде: полный гид, история и советы для путешественников";async function be({canvasElement:i}){const t=i.querySelector("coral-main-banner"),e=t.closest(".demo"),o=t.querySelector('h1[slot="line"]'),r=o.innerHTML;await t.ownerDocument.fonts.ready;const s=()=>t.shadowRoot.querySelector(".line-copy")??o,m=h=>{const a=document.createTreeWalker(h,NodeFilter.SHOW_TEXT);for(let c=a.nextNode();c;c=a.nextNode())for(const l of c.textContent.matchAll(/[\p{L}\p{N}]+/gu)){const p=document.createRange();p.setStart(c,l.index),p.setEnd(c,l.index+l[0].length);const d=[...p.getClientRects()].filter(g=>g.width&&g.height),u=h.getBoundingClientRect();if(d.some(g=>g.left<u.left-1||g.right>u.right+1||Math.abs(g.top+g.bottom-(d[0].top+d[0].bottom))>Math.min(g.height,d[0].height)))return!1}return!0};try{for(const a of[390,700,1100,1370,390])e.style.width=a+"px",e.style.maxWidth="none",await new Promise(c=>requestAnimationFrame(()=>requestAnimationFrame(c))),await w(()=>{const c=s(),l=parseFloat(getComputedStyle(c).fontSize);n([28,32,40,56]).toContain(l),n(getComputedStyle(c).lineHeight).toBe(l+8+"px"),n(m(c)).toBe(!0),n(o.innerHTML).toBe(r),n(t.shadowRoot.querySelector('[part~="root"]').getBoundingClientRect().width).toBeLessThanOrEqual(e.getBoundingClientRect().width);const p=t.shadowRoot.querySelector(".line-copy");p&&(n(p).toHaveAttribute("aria-hidden","true"),n(p.inert).toBe(!0),n(p.querySelector("[id], a, button, [tabindex]")).toBeNull(),n(l).toBe(28))});o.textContent="для путешественников",t.lineWidth=8,await w(()=>n(t.shadowRoot.querySelector(".line-copy")).toBeVisible()),o.remove(),await w(()=>n(t.shadowRoot.querySelector(".line-copy")).toBeNull()),t.lineWidth=0,o.textContent="Море",t.append(o),e.style.width="1370px",await w(()=>{n(getComputedStyle(o).fontSize).toBe("56px"),n(t.shadowRoot.querySelector(".line-copy")).toBeNull()});const h=t.nextSibling;t.remove(),o.innerHTML=r,e.insertBefore(t,h),await t.updateComplete,await w(()=>n(m(s())).toBe(!0))}finally{t.lineWidth=0,o.parentNode||t.append(o),o.innerHTML=r,e.style.removeProperty("width"),e.style.removeProperty("max-width")}}const T={...b,name:"Проверка подбора заголовка",tags:["!dev"],args:{...b.args,...E,heading:he},play:be},k={...y,name:"Проверка подбора заголовка NLP",tags:["!dev"],args:{...y.args,heading:he,caption:"",actionLabel:""},play:be},ke=["Example","Wording","Geotag","OneAction","TwoActions","Themes","Responsive","Nlp","FitCheck","NlpFitCheck"];var F,_,O;b.parameters={...b.parameters,docs:{...(F=b.parameters)==null?void 0:F.docs,source:{originalSource:`{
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
}`,...(O=(_=b.parameters)==null?void 0:_.docs)==null?void 0:O.source}}};var z,M,V;S.parameters={...S.parameters,docs:{...(z=S.parameters)==null?void 0:z.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Надзаголовок и пояснение',
    args: { ...Example.args, eyebrow: 'Отдых в России', caption: 'Зимние каникулы в горах' },
}`,...(V=(M=S.parameters)==null?void 0:M.docs)==null?void 0:V.source}}};var P,$,D;f.parameters={...f.parameters,docs:{...(P=f.parameters)==null?void 0:P.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Геометка на баннере',
    args: { ...Wording.args, location: 'Красная Поляна' },
}`,...(D=($=f.parameters)==null?void 0:$.docs)==null?void 0:D.source}}};var j,G,K;x.parameters={...x.parameters,docs:{...(j=x.parameters)==null?void 0:j.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Одна кнопка',
    args: { ...Geotag.args, actionLabel: 'Найти тур' },
}`,...(K=(G=x.parameters)==null?void 0:G.docs)==null?void 0:K.source}}};var X,U,Y;B.parameters={...B.parameters,docs:{...(X=B.parameters)==null?void 0:X.docs,source:{originalSource:`{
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
}`,...(te=(ee=v.parameters)==null?void 0:ee.docs)==null?void 0:te.source}}};var ne,oe,ae;y.parameters={...y.parameters,docs:{...(ne=y.parameters)==null?void 0:ne.docs,source:{originalSource:`{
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
}`,...(ae=(oe=y.parameters)==null?void 0:oe.docs)==null?void 0:ae.source}}};var re,ie,se;T.parameters={...T.parameters,docs:{...(re=T.parameters)==null?void 0:re.docs,source:{originalSource:`{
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
}`,...(pe=(le=k.parameters)==null?void 0:le.docs)==null?void 0:pe.source}}};export{b as Example,T as FitCheck,f as Geotag,y as Nlp,k as NlpFitCheck,x as OneAction,v as Responsive,q as Themes,B as TwoActions,S as Wording,ke as __namedExportsOrder,Te as default};
