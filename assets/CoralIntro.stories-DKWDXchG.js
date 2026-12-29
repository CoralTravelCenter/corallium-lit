import{s as E}from"./iframe-KJbaTiqL.js";import{c as L,r as S,a as h,t as T}from"./component-DZJYgplx.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-BMigyZmU.js";E();const{expect:s}=__STORYBOOK_MODULE_TEST__,q={id:"coral-intro",title:"Карточки и контент/Текст и заголовок",component:"coral-intro",tags:["autodocs"],parameters:{docs:L}};function _(n,e){const t=n.querySelector("button");if(!t||!URL.canParse(e.actionUrl)||new URL(e.actionUrl).protocol!=="https:")return;const a=n.ownerDocument.createElement("a");a.href=e.actionUrl,a.textContent=e.actionLabel,t.replaceWith(a)}const o={name:"Текст и заголовок",...h("coral-intro",{titleText:"Отели на любой вкус",description:"Семейный отдых, активные выходные или спокойное путешествие вдвоём — найдите свой вариант.",actionLabel:"",actionUrl:""}),render:(n,e)=>S(n,e,_),play:async({canvasElement:n,canvas:e,args:t,globals:a})=>{t=T(t,a);const l=n.querySelector("coral-intro");await l.updateComplete;for(const[B,p]of[["heading",t.titleText],["body",t.description],["actions",t.actionLabel]]){const i=l.querySelector(`[slot="${B}"]`);p?(await s(i).toBeVisible(),await s(i.textContent).toBe(p)):await s(i).toBeNull()}await s(e.getByText("Скопировать")).toBeVisible()}},r={tags:["!dev"],...o,name:"Заголовок и описание",args:{...o.args,description:"Сравните семейные отели у моря и небольшие гостиницы в горах."}},c={tags:["!dev"],...o,name:"Текст и заголовок с кнопкой",args:{...r.args,actionLabel:"Посмотреть отели"}},O=["Example","Description","WithAction"];var m,d,g;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(g=(d=o.parameters)==null?void 0:d.docs)==null?void 0:g.source}}};var x,u,b;r.parameters={...r.parameters,docs:{...(x=r.parameters)==null?void 0:x.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Заголовок и описание',
    args: { ...Example.args, description: 'Сравните семейные отели у моря и небольшие гостиницы в горах.' },
}`,...(b=(u=r.parameters)==null?void 0:u.docs)==null?void 0:b.source}}};var y,f,w;c.parameters={...c.parameters,docs:{...(y=c.parameters)==null?void 0:y.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Текст и заголовок с кнопкой',
    args: { ...Description.args, actionLabel: 'Посмотреть отели' },
}`,...(w=(f=c.parameters)==null?void 0:f.docs)==null?void 0:w.source}}};export{r as Description,o as Example,c as WithAction,O as __namedExportsOrder,q as default};
