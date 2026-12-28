import{s as J}from"./iframe-CxOZGrv9.js";import{c as P,r as Y,a as Q,b as B}from"./component-DEePGX-l.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-BvSSITb4.js";J();const{expect:p,waitFor:X}=__STORYBOOK_MODULE_TEST__,oe={id:"coral-main-banner",title:"Изображения и баннеры/Главный баннер",component:"coral-main-banner",tags:["autodocs"],parameters:{docs:P}},T="https://b2ccdn.coral.ru/content/img/gid_po_otdyhu/banner_gorn_turkey_",z={wideSrc:B+".webp",tone:["light","dark"],narrowSrc:B+"_mo.webp",narrowTone:["dark","light"],heading:`Предновогодние
скидки`},H={eyebrow:"",caption:"",location:"",actionLabel:"",secondLabel:""};function x(s){const e=Q("coral-main-banner",s),t={type:"select",labels:{dark:"Тёмный фон, светлый текст",light:"Светлый фон, тёмный текст"}};for(const a of["tone","narrowTone","lightTone","darkTone"])e.argTypes[a]&&(e.argTypes[a].control=t);return e}function I(s,e,t=!1){const a=n=>s.ownerDocument.createElement(n);for(const n of s.querySelectorAll("coral-image")){const c=n.slot.endsWith("-dark");if(n.setAttribute("src",e.wideSrc??(c?e.darkSrc:e.lightSrc)),n.setAttribute("tone",e.tone??(c?e.darkTone:e.lightTone)),e.narrowSrc){const o=n.cloneNode();o.slot=n.slot.replace("wide","phone"),o.setAttribute("src",e.narrowSrc),o.setAttribute("tone",e.narrowTone),n.before(o,`
    `)}}const d=s.querySelector('[slot="line"]');d.replaceChildren();for(const[n,c]of e.heading.split(`
`).entries())n&&d.append(a("br")),d.append(c);if(e.eyebrow){const n=a("span");n.slot="preface",n.textContent=e.eyebrow,d.before(n,`
    `)}e.heading||d.remove();function g(n,c,o){const r=a(n);return r.slot=c,r.textContent=o,s.append("    ",r,`
`),r}e.caption&&g("p","subline",e.caption),e.location&&g("span","geotag",e.location);const m=[e.actionLabel,e.secondLabel].filter(Boolean);if(m.length){const n=g("coral-button-group","actions","");(t||m.length>1)&&n.setAttribute("trait","pale");for(const[c,o]of m.entries()){const r=a("coral-button");m.length>1&&c===0&&r.setAttribute("primary","");const l=a(t?"a":"button");t?(r.setAttribute("trait","pale"),l.setAttribute("href","#hotels")):l.type="button",l.textContent=o,r.append(l),n.append(`
        `,r)}n.append(`
    `)}}const i={name:"Главный баннер",...x({...z,...H}),render:(s,e)=>Y(s,e,I),play:async({canvasElement:s,canvas:e,args:t})=>{const a=s.querySelector("coral-main-banner");await a.updateComplete;const d={preface:t.eyebrow,line:t.heading,subline:t.caption,geotag:t.location};for(const[o,r]of Object.entries(d)){const l=a.querySelector(`[slot="${o}"]`);r?(await p(l).toBeVisible(),await p(l.textContent).toBe(o==="line"?r.replaceAll(`
`,""):r)):await p(l).toBeNull()}await p(a.querySelector("coral-image[style]")).toBeNull();const g=a.shadowRoot.querySelector('[part="wording"]'),m=a.shadowRoot.querySelector('[part~="root"]'),n=!!t.narrowSrc&&m.getBoundingClientRect().width<608;await X(()=>{const o=a.shadowRoot.querySelector('[part="visual"] slot').assignedElements()[0],r=o.slot.endsWith("-dark")?t.darkSrc:t.lightSrc,l=o.slot.endsWith("-dark")?t.darkTone:t.lightTone,y=n?t.narrowTone:t.tone??l;p(o.getAttribute("src")).toBe(n?t.narrowSrc:t.wideSrc??r),p(o.getAttribute("tone")).toBe(y),p(g).toHaveClass(y==="dark"?"light":"dark")});const c=a.querySelectorAll("button, a");await p([...c].map(o=>o.textContent)).toEqual([t.actionLabel,t.secondLabel].filter(Boolean));for(const o of c)await p(o).toBeVisible();await p(e.getByText("Скопировать")).toBeVisible()}},u={...i,name:"Надзаголовок и пояснение",args:{...i.args,eyebrow:"Отдых в России",caption:"Зимние каникулы в горах"}},b={...i,name:"Геометка на баннере",args:{...u.args,location:"Красная Поляна"}},w={...i,name:"Одна кнопка",args:{...b.args,actionLabel:"Найти тур"}},h={...i,name:"Две кнопки",args:{...w.args,secondLabel:"Выбрать отель"}},S={...i,name:"Разные фото для каждой темы",...x({lightSrc:T+"6.webp",lightTone:["light","dark"],darkSrc:T+"7.webp",darkTone:["dark","light"],...H,eyebrow:"Турция",heading:"В горы"})},f={...i,...x({...z,caption:"Лучшие предложения на отдых до конца года",actionLabel:"Выбрать тур"}),name:"Адаптивное фото и текст",render:(s,e)=>Y(s,e,(t,a)=>I(t,a,!0))},ae=["Example","Wording","Geotag","OneAction","TwoActions","Themes","Responsive"];var k,C,A;i.parameters={...i.parameters,docs:{...(k=i.parameters)==null?void 0:k.docs,source:{originalSource:`{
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
}`,...(A=(C=i.parameters)==null?void 0:C.docs)==null?void 0:A.source}}};var E,q,L;u.parameters={...u.parameters,docs:{...(E=u.parameters)==null?void 0:E.docs,source:{originalSource:`{
    ...Example,
    name: 'Надзаголовок и пояснение',
    args: { ...Example.args, eyebrow: 'Отдых в России', caption: 'Зимние каникулы в горах' },
}`,...(L=(q=u.parameters)==null?void 0:q.docs)==null?void 0:L.source}}};var _,v,R;b.parameters={...b.parameters,docs:{...(_=b.parameters)==null?void 0:_.docs,source:{originalSource:`{
    ...Example,
    name: 'Геометка на баннере',
    args: { ...Wording.args, location: 'Красная Поляна' },
}`,...(R=(v=b.parameters)==null?void 0:v.docs)==null?void 0:R.source}}};var O,W,V;w.parameters={...w.parameters,docs:{...(O=w.parameters)==null?void 0:O.docs,source:{originalSource:`{
    ...Example,
    name: 'Одна кнопка',
    args: { ...Geotag.args, actionLabel: 'Найти тур' },
}`,...(V=(W=w.parameters)==null?void 0:W.docs)==null?void 0:V.source}}};var N,D,F;h.parameters={...h.parameters,docs:{...(N=h.parameters)==null?void 0:N.docs,source:{originalSource:`{
    ...Example,
    name: 'Две кнопки',
    args: { ...OneAction.args, secondLabel: 'Выбрать отель' },
}`,...(F=(D=h.parameters)==null?void 0:D.docs)==null?void 0:F.source}}};var G,j,M;S.parameters={...S.parameters,docs:{...(G=S.parameters)==null?void 0:G.docs,source:{originalSource:`{
    ...Example,
    name: 'Разные фото для каждой темы',
    ...bannerControls({
        lightSrc: mountains + '6.webp', lightTone: ['light', 'dark'],
        darkSrc: mountains + '7.webp', darkTone: ['dark', 'light'],
        ...details, eyebrow: 'Турция', heading: 'В горы',
    }),
}`,...(M=(j=S.parameters)==null?void 0:j.docs)==null?void 0:M.source}}};var $,K,U;f.parameters={...f.parameters,docs:{...($=f.parameters)==null?void 0:$.docs,source:{originalSource:`{
    ...Example,
    ...bannerControls({
        ...campaign, caption: 'Лучшие предложения на отдых до конца года', actionLabel: 'Выбрать тур',
    }),
    name: 'Адаптивное фото и текст',
    render: (args, context) => renderComponent(args, context, (banner, values) => prepareBanner(banner, values, true)),
}`,...(U=(K=f.parameters)==null?void 0:K.docs)==null?void 0:U.source}}};export{i as Example,b as Geotag,w as OneAction,f as Responsive,S as Themes,h as TwoActions,u as Wording,ae as __namedExportsOrder,oe as default};
