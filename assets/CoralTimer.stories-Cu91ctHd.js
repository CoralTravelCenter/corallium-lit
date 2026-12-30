import{s as _}from"./iframe-C8I8eIYv.js";import{a as q,d as k,b as V}from"./builder-utZFT-h1.js";import{c as I,a as U,t as F,r as z,l as H}from"./component-CjrexAI5.js";import"./preload-helper-Dp1pzeXC.js";import"./accordion-DIWaWXth.js";import"./blocks-DIi7CcvB.js";_();const{expect:r,waitFor:N}=__STORYBOOK_MODULE_TEST__,j={id:"coral-timer",title:"Таймер/Обратный отсчёт",component:"coral-timer",tags:["autodocs"],parameters:{docs:I}},d=U("coral-timer",{heading:"До конца раннего бронирования",description:"Выберите отель и удобные даты для следующего путешествия.",actionLabel:"Выбрать тур",actionUrl:"https://www.coral.ru/"});d.argTypes.timer.control="date";const e={name:"Обратный отсчёт",...d,render:(t,o)=>{const a=new Date(t.timer),m=t.timer!=null&&Number.isFinite(a.getTime())?a.toISOString():"";return z({...t,timer:m},o,H)},play:async({canvasElement:t,canvas:o,args:a,globals:m})=>{var u;a=F(a,m);const i=t.querySelector("coral-timer");await i.updateComplete,await r(o.getByText("Скопировать")).toBeVisible();const p=i.shadowRoot.querySelector('[role="timer"]');if(new Date(a.timer).getTime()<=Date.now()){await r(p).toBeNull(),await r(o.getByText("Срок предложения истёк. Таймер скрыт.")).toBeVisible();return}await r(p).toBeVisible(),await r(i).toHaveAttribute("timer",new Date(a.timer).toISOString()),await r(((u=i.querySelector("a"))==null?void 0:u.textContent)??"").toBe(a.actionLabel);const g=p.querySelectorAll('[part="value"]')[3],L=g.textContent;await N(()=>r(g.textContent).not.toBe(L),{timeout:2500})}},s={tags:["!dev"],...e,name:"Без кнопки",args:{...e.args,actionLabel:"",heading:"До старта продаж",description:"Скоро откроем бронирование на лето."}},c={...e,name:"Завершённый отсчёт",parameters:{controls:{include:["timer",d.argTypes.timer.name]}},args:{...e.args,timer:e.args.timer-48*60*60*1e3}},n={name:"Конструктор",parameters:V,args:{heading:e.args.heading,body:{answer:e.args.description},actions:"single",wrapSection:!0,zone:"moscow",deadline:new Date(e.args.timer+3*36e5).toISOString().slice(0,16),button:{actionLabel:e.args.actionLabel,actionUrl:e.args.actionUrl,action:"a",newTab:!0,disabled:!1}},render:k,play:q},l={...n,tags:["!dev"],name:"Местное время посетителя без кнопки",args:{...n.args,zone:"local",actions:"none"},play:async t=>{await q(t),await r(t.canvasElement.querySelector("coral-timer")).toHaveAttribute("timer",t.args.deadline)}},G=["Example","WithoutAction","Expired","Builder","VisitorTime"];var w,x,b;e.parameters={...e.parameters,docs:{...(w=e.parameters)==null?void 0:w.docs,source:{originalSource:`{
    name: 'Обратный отсчёт',
    ...controls,
    render: (args, context) => {
        const date = new Date(args.timer);
        const timer = args.timer != null && Number.isFinite(date.getTime()) ? date.toISOString() : '';
        return renderComponent({ ...args, timer }, context, prepareOffer);
    },
    play: async ({ canvasElement, canvas, args, globals }) => {
        args = typographyArgs(args, globals);
        const timer = canvasElement.querySelector('coral-timer');
        await timer.updateComplete;
        await expect(canvas.getByText('Скопировать')).toBeVisible();
        const clock = timer.shadowRoot.querySelector('[role="timer"]');
        if (new Date(args.timer).getTime() <= Date.now()) {
            await expect(clock).toBeNull();
            await expect(canvas.getByText('Срок предложения истёк. Таймер скрыт.')).toBeVisible();
            return;
        }
        await expect(clock).toBeVisible();
        await expect(timer).toHaveAttribute('timer', new Date(args.timer).toISOString());
        await expect(timer.querySelector('a')?.textContent ?? '').toBe(args.actionLabel);
        const seconds = clock.querySelectorAll('[part="value"]')[3];
        const initial = seconds.textContent;
        await waitFor(() => expect(seconds.textContent).not.toBe(initial), { timeout: 2500 });
    },
}`,...(b=(x=e.parameters)==null?void 0:x.docs)==null?void 0:b.source}}};var y,S,B;s.parameters={...s.parameters,docs:{...(y=s.parameters)==null?void 0:y.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Без кнопки',
    args: { ...Example.args, actionLabel: '', heading: 'До старта продаж', description: 'Скоро откроем бронирование на лето.' },
}`,...(B=(S=s.parameters)==null?void 0:S.docs)==null?void 0:B.source}}};var E,T,h;c.parameters={...c.parameters,docs:{...(E=c.parameters)==null?void 0:E.docs,source:{originalSource:`{
    ...Example,
    name: 'Завершённый отсчёт',
    parameters: { controls: { include: ['timer', controls.argTypes.timer.name] } },
    args: { ...Example.args, timer: Example.args.timer - 48 * 60 * 60 * 1000 },
}`,...(h=(T=c.parameters)==null?void 0:T.docs)==null?void 0:h.source}}};var v,A,O;n.parameters={...n.parameters,docs:{...(v=n.parameters)==null?void 0:v.docs,source:{originalSource:`{
    name: 'Конструктор',
    parameters: builderParameters,
    args: {
        heading: Example.args.heading, body: { answer: Example.args.description },
        actions: 'single', wrapSection: true, zone: 'moscow',
        deadline: new Date(Example.args.timer + 3 * 3600000).toISOString().slice(0, 16),
        button: { actionLabel: Example.args.actionLabel, actionUrl: Example.args.actionUrl, action: 'a', newTab: true, disabled: false },
    },
    render: renderActions,
    play: checkActions,
}`,...(O=(A=n.parameters)==null?void 0:A.docs)==null?void 0:O.source}}};var f,D,C;l.parameters={...l.parameters,docs:{...(f=l.parameters)==null?void 0:f.docs,source:{originalSource:`{
    ...Builder,
    tags: ['!dev'],
    name: 'Местное время посетителя без кнопки',
    args: { ...Builder.args, zone: 'local', actions: 'none' },
    play: async context => {
        await checkActions(context);
        await expect(context.canvasElement.querySelector('coral-timer')).toHaveAttribute('timer', context.args.deadline);
    },
}`,...(C=(D=l.parameters)==null?void 0:D.docs)==null?void 0:C.source}}};export{n as Builder,e as Example,c as Expired,l as VisitorTime,s as WithoutAction,G as __namedExportsOrder,j as default};
