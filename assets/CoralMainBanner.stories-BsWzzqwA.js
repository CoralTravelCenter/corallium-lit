import{s as U}from"./iframe-BVLBz-Rs.js";import{c as Y,r as z,e as I,a as J}from"./component-HQg76DPm.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-Dd0foE15.js";U();const{expect:p,waitFor:P}=__STORYBOOK_MODULE_TEST__,oe={id:"coral-main-banner",title:"Изображения и баннеры/Главный баннер",component:"coral-main-banner",tags:["autodocs"],parameters:{docs:Y}},x=I["coral-image"].controls.src,y="https://b2ccdn.coral.ru/content/img/gid_po_otdyhu/banner_gorn_turkey_",Q={lightSrc:x,darkSrc:x,tone:["dark","light"],eyebrow:"",heading:"Море ближе, чем кажется",caption:"",location:"",actionLabel:"",secondLabel:""};function K(i=Q){const e=J("coral-main-banner",i),n={type:"select",labels:{dark:"Тёмный фон, светлый текст",light:"Светлый фон, тёмный текст"}};return e.argTypes.tone.control=n,e.argTypes.narrowTone&&(e.argTypes.tone.name="Тон фото от 608 px",e.parameters.controls.include.push(e.argTypes.tone.name),e.argTypes.narrowTone.control=n),e}function X(i,e){const n=t=>i.ownerDocument.createElement(t),s="wideSrc"in e;for(const t of i.querySelectorAll("coral-image")){const l=t.slot.endsWith("-dark")?e.darkSrc:e.lightSrc;if(t.setAttribute("src",e.wideSrc??l),t.setAttribute("tone",e.tone),s?t.removeAttribute("style"):e.tone==="light"&&t.setAttribute("style","filter:contrast(.66) brightness(1.2)"),e.narrowSrc){const o=t.cloneNode();o.slot=t.slot.replace("wide","phone"),o.setAttribute("src",e.narrowSrc),o.setAttribute("tone",e.narrowTone),t.before(o,`
    `)}}const d=i.querySelector('[slot="line"]');d.replaceChildren();for(const[t,l]of e.heading.split(`
`).entries())t&&d.append(n("br")),d.append(l);if(e.eyebrow){const t=n("span");t.slot="preface",t.textContent=e.eyebrow,d.before(t,`
    `)}e.heading||d.remove();function g(t,l,o){const a=n(t);return a.slot=l,a.textContent=o,i.append("    ",a,`
`),a}e.caption&&g("p","subline",e.caption),e.location&&g("span","geotag",e.location);const m=[e.actionLabel,e.secondLabel].filter(Boolean);if(m.length){const t=g("coral-button-group","actions","");(s||m.length>1)&&t.setAttribute("trait","pale");for(const[l,o]of m.entries()){const a=n("coral-button");m.length>1&&l===0&&a.setAttribute("primary","");const c=n(s?"a":"button");s?(a.setAttribute("trait","pale"),c.setAttribute("href","#hotels")):c.type="button",c.textContent=o,a.append(c),t.append(`
        `,a)}t.append(`
    `)}}const r={name:"Главный баннер",...K(),render:(i,e)=>z(i,e,X),play:async({canvasElement:i,canvas:e,args:n})=>{const s=i.querySelector("coral-main-banner");await s.updateComplete;const d={preface:n.eyebrow,line:n.heading,subline:n.caption,geotag:n.location};for(const[o,a]of Object.entries(d)){const c=s.querySelector(`[slot="${o}"]`);a?(await p(c).toBeVisible(),await p(c.textContent).toBe(o==="line"?a.replaceAll(`
`,""):a)):await p(c).toBeNull()}const g=s.shadowRoot.querySelector('[part="wording"]'),m=s.shadowRoot.querySelector('[part~="root"]'),t=!!n.narrowSrc&&m.getBoundingClientRect().width<608;await P(()=>{const o=s.shadowRoot.querySelector('[part="visual"] slot').assignedElements()[0],a=o.slot.endsWith("-dark")?n.darkSrc:n.lightSrc,c=t?n.narrowTone:n.tone;p(o.getAttribute("src")).toBe(t?n.narrowSrc:n.wideSrc??a),p(o.getAttribute("tone")).toBe(c),p(g).toHaveClass(c==="dark"?"light":"dark")});const l=s.querySelectorAll("button, a");await p([...l].map(o=>o.textContent)).toEqual([n.actionLabel,n.secondLabel].filter(Boolean));for(const o of l)await p(o).toBeVisible();await p(e.getByText("Скопировать")).toBeVisible()}},u={...r,name:"Надзаголовок и пояснение",args:{...r.args,eyebrow:"Отдых в России",caption:"Выберите отель на побережье Сочи"}},b={...r,name:"Геометка на баннере",args:{...u.args,location:"Сочи"}},w={...r,name:"Одна кнопка",args:{...b.args,actionLabel:"Найти тур"}},h={...r,name:"Две кнопки",args:{...w.args,secondLabel:"Выбрать отель"}},S={...r,name:"Разные фото для каждой темы",args:{...r.args,eyebrow:"Турция",heading:"На лыжах в горы",tone:"light",lightSrc:y+"6.webp",darkSrc:y+"7.webp"}},B="https://b2ccdn.coral.ru/content/doc/action/content_main_banner",f={...r,...K({wideSrc:B+".webp",tone:["light","dark"],narrowSrc:B+"_mo.webp",narrowTone:["dark","light"],heading:`Предновогодние
скидки`,caption:"Лучшие предложения на отдых до конца года",actionLabel:"Выбрать тур"}),name:"Адаптивное фото и текст"},ae=["Example","Wording","Geotag","OneAction","TwoActions","Themes","Responsive"];var A,C,T;r.parameters={...r.parameters,docs:{...(A=r.parameters)==null?void 0:A.docs,source:{originalSource:`{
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
                await expect(element.textContent).toBe(slot === 'line' ? text.replaceAll('\\n', '') : text);
            } else await expect(element).toBeNull();
        }
        const wording = banner.shadowRoot.querySelector('[part="wording"]');
        const root = banner.shadowRoot.querySelector('[part~="root"]');
        const phone = Boolean(args.narrowSrc) && root.getBoundingClientRect().width < 608;
        await waitFor(() => {
            const image = banner.shadowRoot.querySelector('[part="visual"] slot').assignedElements()[0];
            const themedSrc = image.slot.endsWith('-dark') ? args.darkSrc : args.lightSrc;
            const tone = phone ? args.narrowTone : args.tone;
            expect(image.getAttribute('src')).toBe(phone ? args.narrowSrc : args.wideSrc ?? themedSrc);
            expect(image.getAttribute('tone')).toBe(tone);
            expect(wording).toHaveClass(tone === 'dark' ? 'light' : 'dark');
        });
        const actions = banner.querySelectorAll('button, a');
        await expect([...actions].map(action => action.textContent)).toEqual([args.actionLabel, args.secondLabel].filter(Boolean));
        for (const action of actions) await expect(action).toBeVisible();
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(T=(C=r.parameters)==null?void 0:C.docs)==null?void 0:T.source}}};var k,E,_;u.parameters={...u.parameters,docs:{...(k=u.parameters)==null?void 0:k.docs,source:{originalSource:`{
    ...Example,
    name: 'Надзаголовок и пояснение',
    args: { ...Example.args, eyebrow: 'Отдых в России', caption: 'Выберите отель на побережье Сочи' },
}`,...(_=(E=u.parameters)==null?void 0:E.docs)==null?void 0:_.source}}};var q,L,v;b.parameters={...b.parameters,docs:{...(q=b.parameters)==null?void 0:q.docs,source:{originalSource:`{
    ...Example,
    name: 'Геометка на баннере',
    args: { ...Wording.args, location: 'Сочи' },
}`,...(v=(L=b.parameters)==null?void 0:L.docs)==null?void 0:v.source}}};var R,O,V;w.parameters={...w.parameters,docs:{...(R=w.parameters)==null?void 0:R.docs,source:{originalSource:`{
    ...Example,
    name: 'Одна кнопка',
    args: { ...Geotag.args, actionLabel: 'Найти тур' },
}`,...(V=(O=w.parameters)==null?void 0:O.docs)==null?void 0:V.source}}};var W,D,F;h.parameters={...h.parameters,docs:{...(W=h.parameters)==null?void 0:W.docs,source:{originalSource:`{
    ...Example,
    name: 'Две кнопки',
    args: { ...OneAction.args, secondLabel: 'Выбрать отель' },
}`,...(F=(D=h.parameters)==null?void 0:D.docs)==null?void 0:F.source}}};var G,N,j;S.parameters={...S.parameters,docs:{...(G=S.parameters)==null?void 0:G.docs,source:{originalSource:`{
    ...Example,
    name: 'Разные фото для каждой темы',
    args: {
        ...Example.args, eyebrow: 'Турция', heading: 'На лыжах в горы', tone: 'light',
        lightSrc: mountains + '6.webp', darkSrc: mountains + '7.webp',
    },
}`,...(j=(N=S.parameters)==null?void 0:N.docs)==null?void 0:j.source}}};var H,M,$;f.parameters={...f.parameters,docs:{...(H=f.parameters)==null?void 0:H.docs,source:{originalSource:`{
    ...Example,
    ...bannerControls({
        wideSrc: campaign + '.webp', tone: ['light', 'dark'],
        narrowSrc: campaign + '_mo.webp', narrowTone: ['dark', 'light'],
        heading: 'Предновогодние\\nскидки', caption: 'Лучшие предложения на отдых до конца года',
        actionLabel: 'Выбрать тур',
    }),
    name: 'Адаптивное фото и текст',
}`,...($=(M=f.parameters)==null?void 0:M.docs)==null?void 0:$.source}}};export{r as Example,b as Geotag,w as OneAction,f as Responsive,S as Themes,h as TwoActions,u as Wording,ae as __namedExportsOrder,oe as default};
