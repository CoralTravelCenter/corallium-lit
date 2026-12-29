import{s as C}from"./iframe-wlBBHLeI.js";import{c as O,a as h,t as v,r as D,l as f}from"./component-C8SQkIPK.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-Bdv5RMOH.js";C();const{expect:r,waitFor:_}=__STORYBOOK_MODULE_TEST__,k={id:"coral-timer",title:"Таймер/Обратный отсчёт",component:"coral-timer",tags:["autodocs"],parameters:{docs:O}},l=h("coral-timer",{heading:"До конца раннего бронирования",description:"Выберите отель и удобные даты для следующего путешествия.",actionLabel:"Выбрать тур",actionUrl:"https://www.coral.ru/"});l.argTypes.timer.control="date";const e={name:"Обратный отсчёт",...l,render:(a,o)=>{const t=new Date(a.timer),c=a.timer!=null&&Number.isFinite(t.getTime())?t.toISOString():"";return D({...a,timer:c},o,f)},play:async({canvasElement:a,canvas:o,args:t,globals:c})=>{var d;t=v(t,c);const n=a.querySelector("coral-timer");await n.updateComplete,await r(o.getByText("Скопировать")).toBeVisible();const m=n.shadowRoot.querySelector('[role="timer"]');if(new Date(t.timer).getTime()<=Date.now()){await r(m).toBeNull(),await r(o.getByText("Срок предложения истёк. Таймер скрыт.")).toBeVisible();return}await r(m).toBeVisible(),await r(n).toHaveAttribute("timer",new Date(t.timer).toISOString()),await r(((d=n.querySelector("a"))==null?void 0:d.textContent)??"").toBe(t.actionLabel);const p=m.querySelectorAll('[part="value"]')[3],E=p.textContent;await _(()=>r(p.textContent).not.toBe(E),{timeout:2500})}},i={tags:["!dev"],...e,name:"Без кнопки",args:{...e.args,actionLabel:"",heading:"До старта продаж",description:"Скоро откроем бронирование на лето."}},s={...e,name:"Завершённый отсчёт",parameters:{controls:{include:["timer",l.argTypes.timer.name]}},args:{...e.args,timer:e.args.timer-48*60*60*1e3}},F=["Example","WithoutAction","Expired"];var g,u,w;e.parameters={...e.parameters,docs:{...(g=e.parameters)==null?void 0:g.docs,source:{originalSource:`{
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
}`,...(w=(u=e.parameters)==null?void 0:u.docs)==null?void 0:w.source}}};var x,y,S;i.parameters={...i.parameters,docs:{...(x=i.parameters)==null?void 0:x.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Без кнопки',
    args: { ...Example.args, actionLabel: '', heading: 'До старта продаж', description: 'Скоро откроем бронирование на лето.' },
}`,...(S=(y=i.parameters)==null?void 0:y.docs)==null?void 0:S.source}}};var b,B,T;s.parameters={...s.parameters,docs:{...(b=s.parameters)==null?void 0:b.docs,source:{originalSource:`{
    ...Example,
    name: 'Завершённый отсчёт',
    parameters: { controls: { include: ['timer', controls.argTypes.timer.name] } },
    args: { ...Example.args, timer: Example.args.timer - 48 * 60 * 60 * 1000 },
}`,...(T=(B=s.parameters)==null?void 0:B.docs)==null?void 0:T.source}}};export{e as Example,s as Expired,i as WithoutAction,F as __namedExportsOrder,k as default};
