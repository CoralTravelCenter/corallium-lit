import{s as B}from"./iframe-CzVUWUwz.js";import{c as E,r as L,a as S}from"./component-CB6SIJh8.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-DTw3pji1.js";B();const{expect:s}=__STORYBOOK_MODULE_TEST__,D={id:"coral-intro",title:"Карточки и контент/Вступление",component:"coral-intro",tags:["autodocs"],parameters:{docs:E}};function T(o,e){const n=o.querySelector("button");if(!n||!URL.canParse(e.actionUrl)||new URL(e.actionUrl).protocol!=="https:")return;const a=o.ownerDocument.createElement("a");a.href=e.actionUrl,a.textContent=e.actionLabel,n.replaceWith(a)}const t={name:"Вступление",...S("coral-intro",{titleText:"Отели на любой вкус",description:"",actionLabel:"",actionUrl:""}),render:(o,e)=>L(o,e,T),play:async({canvasElement:o,canvas:e,args:n})=>{const a=o.querySelector("coral-intro");await a.updateComplete;for(const[w,l]of[["heading",n.titleText],["body",n.description],["actions",n.actionLabel]]){const i=a.querySelector(`[slot="${w}"]`);l?(await s(i).toBeVisible(),await s(i.textContent).toBe(l)):await s(i).toBeNull()}await s(e.getByText("Скопировать")).toBeVisible()}},r={...t,name:"Заголовок и описание",args:{...t.args,description:"Сравните семейные отели у моря и небольшие гостиницы в горах."}},c={...t,name:"Вступление с кнопкой",args:{...r.args,actionLabel:"Посмотреть отели"}},q=["Example","Description","WithAction"];var p,m,d;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`{
    name: 'Вступление',
    ...controlsFor('coral-intro', {
        titleText: 'Отели на любой вкус', description: '', actionLabel: '', actionUrl: '',
    }),
    render: (args, context) => renderComponent(args, context, prepareIntro),
    play: async ({ canvasElement, canvas, args }) => {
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
}`,...(d=(m=t.parameters)==null?void 0:m.docs)==null?void 0:d.source}}};var x,u,g;r.parameters={...r.parameters,docs:{...(x=r.parameters)==null?void 0:x.docs,source:{originalSource:`{
    ...Example,
    name: 'Заголовок и описание',
    args: { ...Example.args, description: 'Сравните семейные отели у моря и небольшие гостиницы в горах.' },
}`,...(g=(u=r.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};var b,y,f;c.parameters={...c.parameters,docs:{...(b=c.parameters)==null?void 0:b.docs,source:{originalSource:`{
    ...Example,
    name: 'Вступление с кнопкой',
    args: { ...Description.args, actionLabel: 'Посмотреть отели' },
}`,...(f=(y=c.parameters)==null?void 0:y.docs)==null?void 0:f.source}}};export{r as Description,t as Example,c as WithAction,q as __namedExportsOrder,D as default};
