import{s as U}from"./iframe-9-cS0r6I.js";import{c as Y,r as z,a as I,e as J}from"./component-CUh_AbfZ.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-EkJKCwN-.js";U();const{expect:i}=__STORYBOOK_MODULE_TEST__,ne={id:"coral-main-banner",title:"Изображения и баннеры/Главный баннер",component:"coral-main-banner",tags:["autodocs"],parameters:{docs:Y}},y=J["coral-image"].controls.src,S="https://b2ccdn.coral.ru/content/img/gid_po_otdyhu/banner_gorn_turkey_",P={lightSrc:y,darkSrc:y,tone:["dark","light"],eyebrow:"",heading:"Море ближе, чем кажется",caption:"",location:"",actionLabel:"",secondLabel:""};function K(s={}){const e=I("coral-main-banner",{...P,...s});return e.argTypes.tone.control={type:"select",labels:{dark:"Тёмный фон, светлый текст",light:"Светлый фон, тёмный текст"}},e}function Q(s,e){const n=t=>s.ownerDocument.createElement(t),l=s.querySelectorAll("coral-image");for(const t of l)if(t.setAttribute("src",t.slot.endsWith("-dark")?e.darkSrc:e.lightSrc),e.tone==="light"&&(t.setAttribute("tone","light"),t.setAttribute("style","filter:contrast(.66) brightness(1.2)")),e.narrowSrc){const o=t.cloneNode();o.slot=t.slot.replace("wide","phone"),o.setAttribute("src",e.narrowSrc),t.before(o,`
    `)}const m=s.querySelector('[slot="line"]');if(m.textContent=e.heading,e.eyebrow){const t=n("span");t.slot="preface",t.textContent=e.eyebrow,m.before(t,`
    `)}e.heading||m.remove();function d(t,o,p){const a=n(t);return a.slot=o,a.textContent=p,s.append("    ",a,`
`),a}e.caption&&d("p","subline",e.caption),e.location&&d("span","geotag",e.location);const c=[e.actionLabel,e.secondLabel].filter(Boolean);if(c.length){const t=d("coral-button-group","actions","");c.length>1&&t.setAttribute("trait","pale");for(const[o,p]of c.entries()){const a=n("coral-button");c.length>1&&o===0&&a.setAttribute("primary","");const x=n("button");x.type="button",x.textContent=p,a.append(x),t.append(`
        `,a)}t.append(`
    `)}}const r={name:"Главный баннер",...K(),render:(s,e)=>z(s,e,Q),play:async({canvasElement:s,canvas:e,args:n})=>{const l=s.querySelector("coral-main-banner");await l.updateComplete;const m={preface:n.eyebrow,line:n.heading,subline:n.caption,geotag:n.location};for(const[o,p]of Object.entries(m)){const a=l.querySelector(`[slot="${o}"]`);p?(await i(a).toBeVisible(),await i(a.textContent).toBe(p)):await i(a).toBeNull()}const d=l.shadowRoot.querySelector('[part="wording"]');await i(d).toHaveClass(n.tone==="dark"?"light":"dark");const c=l.shadowRoot.querySelector('[part="visual"] slot').assignedElements()[0];await i(c).toBeDefined(),await i(c.getAttribute("src")).toBe(c.slot.includes("-phone-")?n.narrowSrc:c.slot.endsWith("-dark")?n.darkSrc:n.lightSrc);const t=l.querySelectorAll("button");await i([...t].map(o=>o.textContent)).toEqual([n.actionLabel,n.secondLabel].filter(Boolean));for(const o of t)await i(o).toBeVisible();await i(e.getByText("Скопировать")).toBeVisible()}},g={...r,name:"Надзаголовок и пояснение",args:{...r.args,eyebrow:"Отдых в России",caption:"Выберите отель на побережье Сочи"}},u={...r,name:"Геометка на баннере",args:{...g.args,location:"Сочи"}},b={...r,name:"Одна кнопка",args:{...u.args,actionLabel:"Найти тур"}},f={...r,name:"Две кнопки",args:{...b.args,secondLabel:"Выбрать отель"}},w={...r,name:"Разные фото для каждой темы",args:{...r.args,eyebrow:"Турция",heading:"На лыжах в горы",tone:"light",lightSrc:S+"6.webp",darkSrc:S+"7.webp"}},B=K({narrowSrc:S+"5.webp",previewWidth:["396px","100%"]}),h={...r,...B,name:"Фото для узкого контейнера",args:{...B.args,...w.args,tone:"dark"}},oe=["Example","Wording","Geotag","OneAction","TwoActions","Themes","Responsive"];var E,k,C;r.parameters={...r.parameters,docs:{...(E=r.parameters)==null?void 0:E.docs,source:{originalSource:`{
    name: 'Главный баннер',
    ...bannerControls(),
    render: (args, context) => renderComponent(args, context, prepareBanner),
    play: async ({ canvasElement, canvas, args }) => {
        const banner = canvasElement.querySelector('coral-main-banner');
        await banner.updateComplete;
        const slots = { preface: args.eyebrow, line: args.heading, subline: args.caption, geotag: args.location };
        for (const [slot, text] of Object.entries(slots)) {
            const element = banner.querySelector(\`[slot="\${slot}"]\`);
            if (text) {
                await expect(element).toBeVisible();
                await expect(element.textContent).toBe(text);
            } else await expect(element).toBeNull();
        }
        const wording = banner.shadowRoot.querySelector('[part="wording"]');
        await expect(wording).toHaveClass(args.tone === 'dark' ? 'light' : 'dark');
        const image = banner.shadowRoot.querySelector('[part="visual"] slot').assignedElements()[0];
        await expect(image).toBeDefined();
        await expect(image.getAttribute('src')).toBe(image.slot.includes('-phone-') ? args.narrowSrc
            : image.slot.endsWith('-dark') ? args.darkSrc : args.lightSrc);
        const actions = banner.querySelectorAll('button');
        await expect([...actions].map(action => action.textContent)).toEqual([args.actionLabel, args.secondLabel].filter(Boolean));
        for (const action of actions) await expect(action).toBeVisible();
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(C=(k=r.parameters)==null?void 0:k.docs)==null?void 0:C.source}}};var A,v,q;g.parameters={...g.parameters,docs:{...(A=g.parameters)==null?void 0:A.docs,source:{originalSource:`{
    ...Example,
    name: 'Надзаголовок и пояснение',
    args: { ...Example.args, eyebrow: 'Отдых в России', caption: 'Выберите отель на побережье Сочи' },
}`,...(q=(v=g.parameters)==null?void 0:v.docs)==null?void 0:q.source}}};var _,L,T;u.parameters={...u.parameters,docs:{...(_=u.parameters)==null?void 0:_.docs,source:{originalSource:`{
    ...Example,
    name: 'Геометка на баннере',
    args: { ...Wording.args, location: 'Сочи' },
}`,...(T=(L=u.parameters)==null?void 0:L.docs)==null?void 0:T.source}}};var O,R,W;b.parameters={...b.parameters,docs:{...(O=b.parameters)==null?void 0:O.docs,source:{originalSource:`{
    ...Example,
    name: 'Одна кнопка',
    args: { ...Geotag.args, actionLabel: 'Найти тур' },
}`,...(W=(R=b.parameters)==null?void 0:R.docs)==null?void 0:W.source}}};var V,D,G;f.parameters={...f.parameters,docs:{...(V=f.parameters)==null?void 0:V.docs,source:{originalSource:`{
    ...Example,
    name: 'Две кнопки',
    args: { ...OneAction.args, secondLabel: 'Выбрать отель' },
}`,...(G=(D=f.parameters)==null?void 0:D.docs)==null?void 0:G.source}}};var N,j,H;w.parameters={...w.parameters,docs:{...(N=w.parameters)==null?void 0:N.docs,source:{originalSource:`{
    ...Example,
    name: 'Разные фото для каждой темы',
    args: {
        ...Example.args, eyebrow: 'Турция', heading: 'На лыжах в горы', tone: 'light',
        lightSrc: mountains + '6.webp', darkSrc: mountains + '7.webp',
    },
}`,...(H=(j=w.parameters)==null?void 0:j.docs)==null?void 0:H.source}}};var M,$,F;h.parameters={...h.parameters,docs:{...(M=h.parameters)==null?void 0:M.docs,source:{originalSource:`{
    ...Example,
    ...responsive,
    name: 'Фото для узкого контейнера',
    args: { ...responsive.args, ...Themes.args, tone: 'dark' },
}`,...(F=($=h.parameters)==null?void 0:$.docs)==null?void 0:F.source}}};export{r as Example,u as Geotag,b as OneAction,h as Responsive,w as Themes,f as TwoActions,g as Wording,oe as __namedExportsOrder,ne as default};
