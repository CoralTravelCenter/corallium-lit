import{s as _}from"./iframe-wPs_igDk.js";import{a as U,d as C,e as D,b as O}from"./builder-DYw0_y5H.js";import{c as W,r as k,a as G,t as H}from"./component-BaXitkrN.js";import"./preload-helper-Dp1pzeXC.js";import"./accordion-DIWaWXth.js";import"./blocks-DYhHUdYE.js";_();const{expect:r}=__STORYBOOK_MODULE_TEST__,K={id:"coral-intro",title:"Карточки и контент/Текст и заголовок",component:"coral-intro",tags:["autodocs"],parameters:{docs:W}};function V(e,a){const o=e.querySelector("button");if(!o||!URL.canParse(a.actionUrl)||new URL(a.actionUrl).protocol!=="https:")return;const s=e.ownerDocument.createElement("a");s.href=a.actionUrl,s.textContent=a.actionLabel,o.replaceWith(s)}const t={name:"Текст и заголовок",...G("coral-intro",{titleText:"Отели на любой вкус",description:"Семейный отдых, активные выходные или спокойное путешествие вдвоём — найдите свой вариант.",actionLabel:"",actionUrl:""}),render:(e,a)=>k(e,a,V),play:async({canvasElement:e,canvas:a,args:o,globals:s})=>{o=H(o,s);const m=e.querySelector("coral-intro");await m.updateComplete;for(const[q,d]of[["heading",o.titleText],["body",o.description],["actions",o.actionLabel]]){const p=m.querySelector(`[slot="${q}"]`);d?(await r(p).toBeVisible(),await r(p.textContent).toBe(d)):await r(p).toBeNull()}await r(a.getByText("Скопировать")).toBeVisible()}},c={tags:["!dev"],...t,name:"Заголовок и описание",args:{...t.args,description:"Сравните семейные отели у моря и небольшие гостиницы в горах."}},i={tags:["!dev"],...t,name:"Текст и заголовок с кнопкой",args:{...c.args,actionLabel:"Посмотреть отели"}},n={name:"Конструктор",parameters:O,args:{heading:t.args.titleText,body:{answer:t.args.description},actions:"none",group:D,wrapSection:!0,button:{actionLabel:"Посмотреть отели",disabled:!1,action:"a",actionUrl:"/hotels/"}},render:C,play:U},l={...n,tags:["!dev"],name:"Описание со списком и группой кнопок",args:{...n.args,actions:"group",body:{answer:`Завтрак
Трансфер`,lists:["ul","ul"]}},play:async e=>{await U(e),await r(e.canvasElement.querySelectorAll('[slot="body"] li')).toHaveLength(2),await r(e.canvasElement.querySelector("coral-button-group")).toHaveAttribute("slot","actions")}},M=["Example","Description","WithAction","Builder","WithGroup"];var u,g,x;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
    name: 'Текст и заголовок',
    ...controlsFor('coral-intro', {
        titleText: 'Отели на любой вкус',
        description: 'Семейный отдых, активные выходные или спокойное путешествие вдвоём — найдите свой вариант.',
        actionLabel: '', actionUrl: '',
    }),
    render: (args, context) => renderComponent(args, context, prepareIntro),
    play: async ({ canvasElement, canvas, args, globals }) => {
        args = typographyArgs(args, globals);
        const intro = canvasElement.querySelector('coral-intro');
        await intro.updateComplete;
        for (const [slot, text] of [['heading', args.titleText], ['body', args.description], ['actions', args.actionLabel]]) {
            const element = intro.querySelector(\`[slot="\${slot}"]\`);
            if (text) {
                await expect(element).toBeVisible();
                await expect(element.textContent).toBe(text);
            } else await expect(element).toBeNull();
        }
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(x=(g=t.parameters)==null?void 0:g.docs)==null?void 0:x.source}}};var b,y,w;c.parameters={...c.parameters,docs:{...(b=c.parameters)==null?void 0:b.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Заголовок и описание',
    args: { ...Example.args, description: 'Сравните семейные отели у моря и небольшие гостиницы в горах.' },
}`,...(w=(y=c.parameters)==null?void 0:y.docs)==null?void 0:w.source}}};var h,v,S;i.parameters={...i.parameters,docs:{...(h=i.parameters)==null?void 0:h.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Текст и заголовок с кнопкой',
    args: { ...Description.args, actionLabel: 'Посмотреть отели' },
}`,...(S=(v=i.parameters)==null?void 0:v.docs)==null?void 0:S.source}}};var E,f,B;n.parameters={...n.parameters,docs:{...(E=n.parameters)==null?void 0:E.docs,source:{originalSource:`{
    name: 'Конструктор',
    parameters: builderParameters,
    args: {
        heading: Example.args.titleText, body: { answer: Example.args.description },
        actions: 'none', group: exampleGroup, wrapSection: true,
        button: { actionLabel: 'Посмотреть отели', disabled: false, action: 'a', actionUrl: '/hotels/' },
    },
    render: renderActions,
    play: checkActions,
}`,...(B=(f=n.parameters)==null?void 0:f.docs)==null?void 0:B.source}}};var L,A,T;l.parameters={...l.parameters,docs:{...(L=l.parameters)==null?void 0:L.docs,source:{originalSource:`{
    ...Builder,
    tags: ['!dev'],
    name: 'Описание со списком и группой кнопок',
    args: { ...Builder.args, actions: 'group', body: { answer: 'Завтрак\\nТрансфер', lists: ['ul', 'ul'] } },
    play: async context => {
        await checkActions(context);
        await expect(context.canvasElement.querySelectorAll('[slot="body"] li')).toHaveLength(2);
        await expect(context.canvasElement.querySelector('coral-button-group')).toHaveAttribute('slot', 'actions');
    },
}`,...(T=(A=l.parameters)==null?void 0:A.docs)==null?void 0:T.source}}};export{n as Builder,c as Description,t as Example,i as WithAction,l as WithGroup,M as __namedExportsOrder,K as default};
