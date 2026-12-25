import{s as G}from"./iframe-CzVUWUwz.js";import{c as I,r as U,a as J,s as P}from"./component-CB6SIJh8.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-DTw3pji1.js";G();const{expect:t,waitFor:Q}=__STORYBOOK_MODULE_TEST__,te={id:"coral-slider",title:"Слайдер/Слайдер",component:"coral-slider",tags:["autodocs"],parameters:{docs:I}},r=J("coral-slider");r.argTypes.layout.control={type:"select",labels:{"1 / 2 / 3":"От одной до трёх карточек","1 / 2":"Одна или две карточки",1:"По одной карточке"}};r.argTypes.align.control={type:"select",labels:{start:"По левому краю",center:"По центру",end:"По правому краю"}};r.argTypes.nav.control={type:"select",labels:{on:"Показать",off:"Скрыть"}};r.argTypes["pager-scale"].control={type:"select",labels:{discrete:"Точки",continuous:"Непрерывная шкала",off:"Без индикатора"}};const e={name:"Слайдер",...r,render:U,play:async({canvasElement:x,canvas:s,args:a,userEvent:S})=>{const v=x.querySelector("coral-slider");await v.updateComplete,await t(s.getByText("Скопировать")).toBeVisible();const n=v.shadowRoot,l=n.querySelectorAll('[part="slide"]');await t(l).toHaveLength(4);const o=n.querySelector("coral-pager");a["pager-scale"]==="off"?await t(o).toBeNull():(await t(o).toHaveAttribute("scale",a["pager-scale"]),await o.updateComplete);const Y=n.querySelectorAll('[part~="nav"]');await t(Y).toHaveLength(a.nav==="on"?2:0);const c=o==null?void 0:o.shadowRoot.querySelectorAll('[part~="dot"]'),j=l[0].getBoundingClientRect().left,z=i=>Math.abs(i.getBoundingClientRect().left-j)<1,f=async(i,h)=>{const p=n.querySelector(`[part~="nav-${i}"]`);p!=null&&p.getClientRects().length?await S.click(p.shadowRoot.querySelector("button")):c!=null&&c.length?await S.click(c[h]):v[i](),await Q(()=>t(z(l[h])).toBe(!0),{timeout:2e3})};await f(a.loop?"prev":"next",a.loop?l.length-1:1),await f(a.loop?"next":"prev",0)}},d={name:"Один слайд",...r,args:{...e.args,layout:"1"},parameters:{...r.parameters,exampleHtml:P},render:U,play:async({canvasElement:x,canvas:s})=>{const a=x.querySelector("coral-slider");await a.updateComplete,await t(a.querySelectorAll("coral-slide")).toHaveLength(1),await t(s.getByText("Паландокен")).toBeVisible(),await t(a.shadowRoot.querySelector("coral-pager, coral-nav-button")).toBeNull(),await t(s.getByText("Скопировать")).toBeVisible()}},m={...e,name:"Бесконечная прокрутка",args:{...e.args,layout:"1",loop:!0}},u={...e,name:"Навигация с точками",args:{...e.args,layout:"1"}},g={...e,name:"Навигация со шкалой",args:{...e.args,"pager-scale":"continuous"}},w={...e,name:"Только стрелки",args:{...e.args,"pager-scale":"off"}},y={...e,name:"Без стрелок",args:{...e.args,nav:"off"}},re=["Example","Single","Loop","Dots","Continuous","Arrows","WithoutArrows"];var B,E,q;e.parameters={...e.parameters,docs:{...(B=e.parameters)==null?void 0:B.docs,source:{originalSource:`{
    name: 'Слайдер',
    ...controls,
    render: renderComponent,
    play: async ({ canvasElement, canvas, args, userEvent }) => {
        const slider = canvasElement.querySelector('coral-slider');
        await slider.updateComplete;
        await expect(canvas.getByText('Скопировать')).toBeVisible();
        const root = slider.shadowRoot;
        const slides = root.querySelectorAll('[part="slide"]');
        await expect(slides).toHaveLength(4);
        const pager = root.querySelector('coral-pager');
        if (args['pager-scale'] === 'off') await expect(pager).toBeNull();
        else {
            await expect(pager).toHaveAttribute('scale', args['pager-scale']);
            await pager.updateComplete;
        }
        const arrows = root.querySelectorAll('[part~="nav"]');
        await expect(arrows).toHaveLength(args.nav === 'on' ? 2 : 0);
        const dots = pager?.shadowRoot.querySelectorAll('[part~="dot"]');
        const first = slides[0].getBoundingClientRect().left;
        const atStart = slide => Math.abs(slide.getBoundingClientRect().left - first) < 1;
        // На узком экране боковые стрелки скрыты, но точки остаются доступны.
        const move = async (direction, index) => {
            const arrow = root.querySelector(\`[part~="nav-\${direction}"]\`);
            if (arrow?.getClientRects().length) await userEvent.click(arrow.shadowRoot.querySelector('button'));
            else if (dots?.length) await userEvent.click(dots[index]);
            else slider[direction]();
            await waitFor(() => expect(atStart(slides[index])).toBe(true), { timeout: 2000 });
        };
        // В циклическом режиме проверяем переход с первого слайда на последний и обратно.
        await move(args.loop ? 'prev' : 'next', args.loop ? slides.length - 1 : 1);
        await move(args.loop ? 'next' : 'prev', 0);
    },
}`,...(q=(E=e.parameters)==null?void 0:E.docs)==null?void 0:q.source}}};var b,C,R;d.parameters={...d.parameters,docs:{...(b=d.parameters)==null?void 0:b.docs,source:{originalSource:`{
    name: 'Один слайд',
    ...controls,
    args: { ...Example.args, layout: '1' },
    parameters: { ...controls.parameters, exampleHtml: singleSlide },
    render: renderComponent,
    play: async ({ canvasElement, canvas }) => {
        const slider = canvasElement.querySelector('coral-slider');
        await slider.updateComplete;
        await expect(slider.querySelectorAll('coral-slide')).toHaveLength(1);
        await expect(canvas.getByText('Паландокен')).toBeVisible();
        await expect(slider.shadowRoot.querySelector('coral-pager, coral-nav-button')).toBeNull();
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(R=(C=d.parameters)==null?void 0:C.docs)==null?void 0:R.source}}};var A,T,H;m.parameters={...m.parameters,docs:{...(A=m.parameters)==null?void 0:A.docs,source:{originalSource:`{
    ...Example,
    name: 'Бесконечная прокрутка',
    args: { ...Example.args, layout: '1', loop: true },
}`,...(H=(T=m.parameters)==null?void 0:T.docs)==null?void 0:H.source}}};var L,_,V;u.parameters={...u.parameters,docs:{...(L=u.parameters)==null?void 0:L.docs,source:{originalSource:`{
    ...Example,
    name: 'Навигация с точками',
    args: { ...Example.args, layout: '1' },
}`,...(V=(_=u.parameters)==null?void 0:_.docs)==null?void 0:V.source}}};var O,k,D;g.parameters={...g.parameters,docs:{...(O=g.parameters)==null?void 0:O.docs,source:{originalSource:`{
    ...Example,
    name: 'Навигация со шкалой',
    args: { ...Example.args, 'pager-scale': 'continuous' },
}`,...(D=(k=g.parameters)==null?void 0:k.docs)==null?void 0:D.source}}};var N,F,M;w.parameters={...w.parameters,docs:{...(N=w.parameters)==null?void 0:N.docs,source:{originalSource:`{
    ...Example,
    name: 'Только стрелки',
    args: { ...Example.args, 'pager-scale': 'off' },
}`,...(M=(F=w.parameters)==null?void 0:F.docs)==null?void 0:M.source}}};var W,$,K;y.parameters={...y.parameters,docs:{...(W=y.parameters)==null?void 0:W.docs,source:{originalSource:`{
    ...Example,
    name: 'Без стрелок',
    args: { ...Example.args, nav: 'off' },
}`,...(K=($=y.parameters)==null?void 0:$.docs)==null?void 0:K.source}}};export{w as Arrows,g as Continuous,u as Dots,e as Example,m as Loop,d as Single,y as WithoutArrows,re as __namedExportsOrder,te as default};
