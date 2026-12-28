import{s as T}from"./iframe-CqUEYXnb.js";import{c as C,a as O,r as D,g as f}from"./component-C4G8BAbZ.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-CUZia6Kz.js";T();const{expect:t,waitFor:_}=__STORYBOOK_MODULE_TEST__,L={id:"coral-timer",title:"Таймер/Обратный отсчёт",component:"coral-timer",tags:["autodocs"],parameters:{docs:C}},b=O("coral-timer",{heading:"До конца раннего бронирования",description:"Выберите отель и удобные даты для следующего путешествия.",actionLabel:"Выбрать тур",actionUrl:"https://www.coral.ru/"});b.argTypes.timer.control="date";const e={name:"Обратный отсчёт",...b,render:(o,n)=>{const r=new Date(o.timer),a=o.timer!=null&&Number.isFinite(r.getTime())?r.toISOString():"";return D({...o,timer:a},n,f)},play:async({canvasElement:o,canvas:n,args:r})=>{var l;const a=o.querySelector("coral-timer");await a.updateComplete,await t(n.getByText("Скопировать")).toBeVisible();const c=a.shadowRoot.querySelector('[role="timer"]');if(new Date(r.timer).getTime()<=Date.now()){await t(c).toBeNull(),await t(n.getByText("Срок предложения истёк. Таймер скрыт.")).toBeVisible();return}await t(c).toBeVisible(),await t(a).toHaveAttribute("timer",new Date(r.timer).toISOString()),await t(((l=a.querySelector("a"))==null?void 0:l.textContent)??"").toBe(r.actionLabel);const m=c.querySelectorAll('[part="value"]')[3],E=m.textContent;await _(()=>t(m.textContent).not.toBe(E),{timeout:2500})}},i={...e,name:"Без кнопки",args:{...e.args,actionLabel:"",heading:"До старта продаж",description:"Скоро откроем бронирование на лето."}},s={...e,name:"Завершённый отсчёт",args:{...e.args,timer:e.args.timer-48*60*60*1e3}},V=["Example","WithoutAction","Expired"];var p,u,d;e.parameters={...e.parameters,docs:{...(p=e.parameters)==null?void 0:p.docs,source:{originalSource:`{
    name: 'Обратный отсчёт',
    ...controls,
    render: (args, context) => {
        const date = new Date(args.timer);
        const timer = args.timer != null && Number.isFinite(date.getTime()) ? date.toISOString() : '';
        return renderComponent({ ...args, timer }, context, prepareOffer);
    },
    play: async ({ canvasElement, canvas, args }) => {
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
}`,...(d=(u=e.parameters)==null?void 0:u.docs)==null?void 0:d.source}}};var g,w,x;i.parameters={...i.parameters,docs:{...(g=i.parameters)==null?void 0:g.docs,source:{originalSource:`{
    ...Example,
    name: 'Без кнопки',
    args: { ...Example.args, actionLabel: '', heading: 'До старта продаж', description: 'Скоро откроем бронирование на лето.' },
}`,...(x=(w=i.parameters)==null?void 0:w.docs)==null?void 0:x.source}}};var S,y,B;s.parameters={...s.parameters,docs:{...(S=s.parameters)==null?void 0:S.docs,source:{originalSource:`{
    ...Example,
    name: 'Завершённый отсчёт',
    args: { ...Example.args, timer: Example.args.timer - 48 * 60 * 60 * 1000 },
}`,...(B=(y=s.parameters)==null?void 0:y.docs)==null?void 0:B.source}}};export{e as Example,s as Expired,i as WithoutAction,V as __namedExportsOrder,L as default};
