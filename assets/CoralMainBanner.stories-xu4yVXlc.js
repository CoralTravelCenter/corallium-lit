import{s as P}from"./iframe-Bv_lblZh.js";import{c as Q,r as Y,a as Z,d as k}from"./component-g7vT1lSj.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-4ADLyYRg.js";P();const{expect:i,waitFor:ee}=__STORYBOOK_MODULE_TEST__,re={id:"coral-main-banner",title:"Изображения и баннеры/Главный баннер",component:"coral-main-banner",tags:["autodocs"],parameters:{docs:Q}},A="https://b2ccdn.coral.ru/content/img/gid_po_otdyhu/banner_gorn_turkey_",H={wideSrc:k+".webp",tone:["light","dark"],narrowSrc:k+"_mo.webp",narrowTone:["dark","light"],heading:`Предновогодние
скидки`},I={eyebrow:"",caption:"",location:"",actionLabel:"",secondLabel:""};function B(r,t="light"){const e=Z("coral-main-banner",{theme:["light","dark","inherit"],...r});e.args.theme=t,e.argTypes.theme.control={type:"select",labels:{light:"Светлая",dark:"Тёмная",inherit:"Для 2 тем"}};const a={type:"select",labels:{dark:"Тёмный фон, светлый текст",light:"Светлый фон, тёмный текст"}};for(const m of["tone","narrowTone","lightTone","darkTone"])e.argTypes[m]&&(e.argTypes[m].control=a);return e}function J(r,t,e=!1){var S;const a=n=>r.ownerDocument.createElement(n);for(const n of r.querySelectorAll("coral-image")){if(t.theme!=="inherit"&&!n.slot.endsWith("-"+t.theme)){((S=n.nextSibling)==null?void 0:S.nodeType)===Node.TEXT_NODE&&n.nextSibling.remove(),n.remove();continue}const c=n.slot.endsWith("-dark");if(n.setAttribute("src",t.wideSrc??(c?t.darkSrc:t.lightSrc)),n.setAttribute("tone",t.tone??(c?t.darkTone:t.lightTone)),t.narrowSrc!==""){const l=n.cloneNode();l.slot=n.slot.replace("wide","phone"),t.narrowSrc&&(l.setAttribute("src",t.narrowSrc),l.setAttribute("tone",t.narrowTone)),n.before(l,`
    `)}}const m=r.querySelector('[slot="line"]');m.replaceChildren();for(const[n,c]of t.heading.split(`
`).entries())n&&m.append(a("br")),m.append(c);if(t.eyebrow){const n=a("span");n.slot="preface",n.textContent=t.eyebrow,m.before(n,`
    `)}t.heading||m.remove();function g(n,c,l){const o=a(n);return o.slot=c,o.textContent=l,r.append("    ",o,`
`),o}t.caption&&g("p","subline",t.caption),t.location&&g("span","geotag",t.location);const d=[t.actionLabel,t.secondLabel].filter(Boolean);if(d.length){const n=g("coral-button-group","actions","");(e||d.length>1)&&n.setAttribute("trait","pale");for(const[c,l]of d.entries()){const o=a("coral-button");d.length>1&&c===0&&o.setAttribute("primary","");const s=a(e?"a":"button");e?(o.setAttribute("trait","pale"),s.setAttribute("href","#hotels")):s.type="button",s.textContent=l,o.append(s),n.append(`
        `,o)}n.append(`
    `)}}const p={name:"Главный баннер",...B({...H,...I}),render:(r,t)=>Y(r,t,J),play:async({canvasElement:r,canvas:t,args:e})=>{const a=r.querySelector("coral-main-banner");await a.updateComplete;const m={preface:e.eyebrow,line:e.heading,subline:e.caption,geotag:e.location};for(const[o,s]of Object.entries(m)){const u=a.querySelector(`[slot="${o}"]`);s?(await i(u).toBeVisible(),await i(u.textContent).toBe(o==="line"?s.replaceAll(`
`,""):s)):await i(u).toBeNull()}await i(a.querySelector("coral-image[style]")).toBeNull();const g=e.theme==="inherit"?["light","dark"]:[e.theme],d=e.narrowSrc===""?["wide"]:["phone","wide"];await i(a.getAttribute("theme")).toBe(e.theme==="inherit"?null:e.theme),await i([...a.querySelectorAll("coral-image")].map(o=>o.slot)).toEqual(g.flatMap(o=>d.map(s=>`visual-${s}-${o}`)));const S=a.shadowRoot.querySelector('[part="wording"]'),n=a.shadowRoot.querySelector('[part~="root"]'),c=!!e.narrowSrc&&n.getBoundingClientRect().width<608;await ee(()=>{const o=a.shadowRoot.querySelector('[part="visual"] slot').assignedElements()[0],s=o.slot.endsWith("-dark")?e.darkSrc:e.lightSrc,u=o.slot.endsWith("-dark")?e.darkTone:e.lightTone,T=c?e.narrowTone:e.tone??u;i(o.getAttribute("src")).toBe(c?e.narrowSrc:e.wideSrc??s),i(o.getAttribute("tone")).toBe(T),i(S).toHaveClass(T==="dark"?"light":"dark")});const l=a.querySelectorAll("button, a");await i([...l].map(o=>o.textContent)).toEqual([e.actionLabel,e.secondLabel].filter(Boolean));for(const o of l)await i(o).toBeVisible();await i(t.getByText("Скопировать")).toBeVisible()}},h={...p,name:"Надзаголовок и пояснение",args:{...p.args,eyebrow:"Отдых в России",caption:"Зимние каникулы в горах"}},b={...p,name:"Геометка на баннере",args:{...h.args,location:"Красная Поляна"}},w={...p,name:"Одна кнопка",args:{...b.args,actionLabel:"Найти тур"}},f={...p,name:"Две кнопки",args:{...w.args,secondLabel:"Выбрать отель"}},x={...p,name:"Разные фото для каждой темы",...B({lightSrc:A+"6.webp",lightTone:["light","dark"],darkSrc:A+"7.webp",darkTone:["dark","light"],...I,eyebrow:"Турция",heading:"В горы"},"inherit")},y={...p,...B({...H,caption:"Лучшие предложения на отдых до конца года",actionLabel:"Выбрать тур"}),name:"Адаптивное фото и текст",render:(r,t)=>Y(r,t,(e,a)=>J(e,a,!0))},se=["Example","Wording","Geotag","OneAction","TwoActions","Themes","Responsive"];var C,E,q;p.parameters={...p.parameters,docs:{...(C=p.parameters)==null?void 0:C.docs,source:{originalSource:`{
    name: 'Главный баннер',
    ...bannerControls({ ...campaign, ...details }),
    render: (args, context) => renderComponent(args, context, prepareBanner),
    play: async ({ canvasElement, canvas, args }) => {
        const banner = canvasElement.querySelector('coral-main-banner');
        await banner.updateComplete;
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
}`,...(q=(E=p.parameters)==null?void 0:E.docs)==null?void 0:q.source}}};var v,_,L;h.parameters={...h.parameters,docs:{...(v=h.parameters)==null?void 0:v.docs,source:{originalSource:`{
    ...Example,
    name: 'Надзаголовок и пояснение',
    args: { ...Example.args, eyebrow: 'Отдых в России', caption: 'Зимние каникулы в горах' },
}`,...(L=(_=h.parameters)==null?void 0:_.docs)==null?void 0:L.source}}};var O,R,W;b.parameters={...b.parameters,docs:{...(O=b.parameters)==null?void 0:O.docs,source:{originalSource:`{
    ...Example,
    name: 'Геометка на баннере',
    args: { ...Wording.args, location: 'Красная Поляна' },
}`,...(W=(R=b.parameters)==null?void 0:R.docs)==null?void 0:W.source}}};var N,V,$;w.parameters={...w.parameters,docs:{...(N=w.parameters)==null?void 0:N.docs,source:{originalSource:`{
    ...Example,
    name: 'Одна кнопка',
    args: { ...Geotag.args, actionLabel: 'Найти тур' },
}`,...($=(V=w.parameters)==null?void 0:V.docs)==null?void 0:$.source}}};var z,D,M;f.parameters={...f.parameters,docs:{...(z=f.parameters)==null?void 0:z.docs,source:{originalSource:`{
    ...Example,
    name: 'Две кнопки',
    args: { ...OneAction.args, secondLabel: 'Выбрать отель' },
}`,...(M=(D=f.parameters)==null?void 0:D.docs)==null?void 0:M.source}}};var F,G,j;x.parameters={...x.parameters,docs:{...(F=x.parameters)==null?void 0:F.docs,source:{originalSource:`{
    ...Example,
    name: 'Разные фото для каждой темы',
    ...bannerControls({
        lightSrc: mountains + '6.webp', lightTone: ['light', 'dark'],
        darkSrc: mountains + '7.webp', darkTone: ['dark', 'light'],
        ...details, eyebrow: 'Турция', heading: 'В горы',
    }, 'inherit'),
}`,...(j=(G=x.parameters)==null?void 0:G.docs)==null?void 0:j.source}}};var K,U,X;y.parameters={...y.parameters,docs:{...(K=y.parameters)==null?void 0:K.docs,source:{originalSource:`{
    ...Example,
    ...bannerControls({
        ...campaign, caption: 'Лучшие предложения на отдых до конца года', actionLabel: 'Выбрать тур',
    }),
    name: 'Адаптивное фото и текст',
    render: (args, context) => renderComponent(args, context, (banner, values) => prepareBanner(banner, values, true)),
}`,...(X=(U=y.parameters)==null?void 0:U.docs)==null?void 0:X.source}}};export{p as Example,b as Geotag,w as OneAction,y as Responsive,x as Themes,f as TwoActions,h as Wording,se as __namedExportsOrder,re as default};
