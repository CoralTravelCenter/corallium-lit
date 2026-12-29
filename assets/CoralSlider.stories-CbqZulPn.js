import{s as ie}from"./iframe-wpoJpddz.js";import{c as pe,r as se,a as de,s as ue,e as me}from"./component-C3X7vrUA.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-BtsLTxS4.js";ie();const{expect:o,waitFor:A}=__STORYBOOK_MODULE_TEST__,be={id:"coral-slider",title:"Слайдер/Слайдер",component:"coral-slider",tags:["autodocs"],parameters:{docs:pe}},p=de("coral-slider");p.argTypes.layout.control={type:"select",labels:{"1 / 2 / 3":"От одной до трёх карточек","1 / 2":"Одна или две карточки",1:"По одной карточке"}};p.argTypes.align.control={type:"select",labels:{start:"По левому краю",center:"По центру",end:"По правому краю"}};p.argTypes.nav.control={type:"select",labels:{on:"Показать",off:"Скрыть"}};p.argTypes["pager-scale"].control={type:"select",labels:{discrete:"Точки",continuous:"Непрерывная шкала",off:"Без индикатора"}};const t={name:"Слайдер",...p,render:se,play:async({canvasElement:n,canvas:r,args:e,userEvent:a})=>{const c=n.querySelector("coral-slider");await c.updateComplete,await o(r.getByText("Скопировать")).toBeVisible();const s=c.shadowRoot,i=s.querySelectorAll('[part="slide"]');await o(i).toHaveLength(4);const d=s.querySelector("coral-pager");e["pager-scale"]==="off"?await o(d).toBeNull():(await o(d).toHaveAttribute("scale",e["pager-scale"]),await d.updateComplete);const m=s.querySelectorAll('[part~="nav"]');await o(m).toHaveLength(e.nav==="on"?2:0);const l=d==null?void 0:d.shadowRoot.querySelectorAll('[part~="dot"]'),le=i[0].getBoundingClientRect().left,ce=g=>Math.abs(g.getBoundingClientRect().left-le)<1,R=async(g,H)=>{const y=s.querySelector(`[part~="nav-${g}"]`);y!=null&&y.getClientRects().length?await a.click(y.shadowRoot.querySelector("button")):l!=null&&l.length?await a.click(l[H]):c[g](),await A(()=>o(ce(i[H])).toBe(!0),{timeout:2e3})};await R(e.loop?"prev":"next",e.loop?i.length-1:1),await R(e.loop?"next":"prev",0)}},v={name:"Один слайд",...p,args:{...t.args,layout:"1"},parameters:{...p.parameters,exampleHtml:ue},render:se,play:async({canvasElement:n,canvas:r})=>{const e=n.querySelector("coral-slider");await e.updateComplete,await o(e.querySelectorAll("coral-slide")).toHaveLength(1),await o(r.getByText("Паландокен")).toBeVisible(),await o(e.shadowRoot.querySelector("coral-pager, coral-nav-button")).toBeNull(),await o(r.getByText("Скопировать")).toBeVisible()}},w={...t,name:"Бесконечная прокрутка",args:{...t.args,layout:"1",loop:!0}},b={...t,name:"Навигация с точками",args:{...t.args,layout:"1"}},x={...t,name:"Навигация со шкалой",args:{...t.args,"pager-scale":"continuous"}},f={...t,name:"Только стрелки",args:{...t.args,"pager-scale":"off"}},S={...t,name:"Без стрелок",args:{...t.args,nav:"off"}},B=me["coral-slider"].html;function C(n,r=[]){const e=r.flatMap(a=>[a,p.argTypes[a].name]);return{exampleHtml:n,controls:{...p.parameters.controls,exclude:e}}}async function u(n,r,e="start"){const a=n.shadowRoot;await A(()=>{const c=a.querySelector('[part="viewport"]').getBoundingClientRect(),s=a.querySelectorAll('[part="slide"]')[r].getBoundingClientRect(),i=(c.width-s.width)*{start:0,center:.5,end:1}[e];o(Math.abs(s.left-c.left-i)).toBeLessThan(2)},{timeout:2500})}const h={...t,name:"Внешние кнопки",args:{...t.args,nav:"off",layout:"1 / 2"},parameters:C(`<div role="group" aria-label="Листать курорты">
    <coral-nav-button id="story-resorts-prev" preset="left" label="Предыдущий курорт"></coral-nav-button>
    <coral-nav-button id="story-resorts-next" preset="right" label="Следующий курорт"></coral-nav-button>
</div>
${B.replace("<coral-slider>",'<coral-slider prev-button="#story-resorts-prev" next-button="#story-resorts-next">')}`,["nav"]),play:async({canvasElement:n,userEvent:r})=>{const e=n.querySelector("coral-slider"),[a,c]=n.querySelectorAll("coral-nav-button");await e.updateComplete,await A(()=>o(a).toHaveAttribute("disabled"));const s=e.shadowRoot,i=s.querySelectorAll('[part="slide"]'),d=Math.round(s.querySelector('[part="viewport"]').clientWidth/i[0].offsetWidth),m=i.length-d;for(let l=1;l<=m;l++)await r.click(c.shadowRoot.querySelector("button")),await u(e,l),await o(a).not.toHaveAttribute("disabled");await o(c).toHaveAttribute("disabled");for(let l=m-1;l>=0;l--)await r.click(a.shadowRoot.querySelector("button")),await u(e,l);await o(a).toHaveAttribute("disabled")}},E={...t,name:"Выравнивание слайдов",args:{...t.args,layout:"1.5",loop:!0,align:"center"},parameters:C(B,["layout","loop"]),play:async({canvasElement:n,args:r})=>{const e=n.querySelector("coral-slider");await e.updateComplete,await u(e,0,r.align),e.next(),await u(e,1,r.align),e.prev(),await u(e,0,r.align)}},q={...t,name:"Программное управление",args:{...t.args,layout:"2",loop:!0,nav:"off","pager-scale":"off"},parameters:C(`<div role="group" aria-label="Выбор курорта">
    <coral-button trait="pale"><button type="button" data-prev>Назад</button></coral-button>
    <coral-button><button type="button" data-select="2">К третьему курорту</button></coral-button>
    <coral-button trait="pale"><button type="button" data-next>Вперёд</button></coral-button>
</div>
${B.replace("<coral-slider>",'<coral-slider id="story-resorts-api">')}`,["layout","align","nav"]),play:async({canvasElement:n,canvas:r,userEvent:e})=>{const a=n.querySelector("coral-slider");await a.updateComplete;for(const[c,s]of[["Вперёд",1],["Назад",0],["К третьему курорту",2]])await e.click(r.getByRole("button",{name:c})),await u(a,s);a.select(0),await u(a,0)}},xe=["Example","Single","Loop","Dots","Continuous","Arrows","WithoutArrows","External","Alignment","Programmatic"];var k,T,P;t.parameters={...t.parameters,docs:{...(k=t.parameters)==null?void 0:k.docs,source:{originalSource:`{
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
}`,...(P=(T=t.parameters)==null?void 0:T.docs)==null?void 0:P.source}}};var L,_,M;v.parameters={...v.parameters,docs:{...(L=v.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
}`,...(M=(_=v.parameters)==null?void 0:_.docs)==null?void 0:M.source}}};var V,W,$;w.parameters={...w.parameters,docs:{...(V=w.parameters)==null?void 0:V.docs,source:{originalSource:`{
    ...Example,
    name: 'Бесконечная прокрутка',
    args: { ...Example.args, layout: '1', loop: true },
}`,...($=(W=w.parameters)==null?void 0:W.docs)==null?void 0:$.source}}};var O,D,F;b.parameters={...b.parameters,docs:{...(O=b.parameters)==null?void 0:O.docs,source:{originalSource:`{
    ...Example,
    name: 'Навигация с точками',
    args: { ...Example.args, layout: '1' },
}`,...(F=(D=b.parameters)==null?void 0:D.docs)==null?void 0:F.source}}};var N,K,U;x.parameters={...x.parameters,docs:{...(N=x.parameters)==null?void 0:N.docs,source:{originalSource:`{
    ...Example,
    name: 'Навигация со шкалой',
    args: { ...Example.args, 'pager-scale': 'continuous' },
}`,...(U=(K=x.parameters)==null?void 0:K.docs)==null?void 0:U.source}}};var Y,j,z;f.parameters={...f.parameters,docs:{...(Y=f.parameters)==null?void 0:Y.docs,source:{originalSource:`{
    ...Example,
    name: 'Только стрелки',
    args: { ...Example.args, 'pager-scale': 'off' },
}`,...(z=(j=f.parameters)==null?void 0:j.docs)==null?void 0:z.source}}};var G,I,J;S.parameters={...S.parameters,docs:{...(G=S.parameters)==null?void 0:G.docs,source:{originalSource:`{
    ...Example,
    name: 'Без стрелок',
    args: { ...Example.args, nav: 'off' },
}`,...(J=(I=S.parameters)==null?void 0:I.docs)==null?void 0:J.source}}};var Q,X,Z;h.parameters={...h.parameters,docs:{...(Q=h.parameters)==null?void 0:Q.docs,source:{originalSource:`{
    ...Example,
    name: 'Внешние кнопки',
    args: { ...Example.args, nav: 'off', layout: '1 / 2' },
    parameters: sliderParameters(\`<div role="group" aria-label="Листать курорты">
    <coral-nav-button id="story-resorts-prev" preset="left" label="Предыдущий курорт"></coral-nav-button>
    <coral-nav-button id="story-resorts-next" preset="right" label="Следующий курорт"></coral-nav-button>
</div>
\${resorts.replace('<coral-slider>', '<coral-slider prev-button="#story-resorts-prev" next-button="#story-resorts-next">')}\`, ['nav']),
    play: async ({ canvasElement, userEvent }) => {
        const slider = canvasElement.querySelector('coral-slider');
        const [prev, next] = canvasElement.querySelectorAll('coral-nav-button');
        await slider.updateComplete;
        await waitFor(() => expect(prev).toHaveAttribute('disabled'));
        const root = slider.shadowRoot;
        const slides = root.querySelectorAll('[part="slide"]');
        const visible = Math.round(root.querySelector('[part="viewport"]').clientWidth / slides[0].offsetWidth);
        const last = slides.length - visible;
        for (let index = 1; index <= last; index++) {
            await userEvent.click(next.shadowRoot.querySelector('button'));
            await checkPosition(slider, index);
            await expect(prev).not.toHaveAttribute('disabled');
        }
        await expect(next).toHaveAttribute('disabled');
        for (let index = last - 1; index >= 0; index--) {
            await userEvent.click(prev.shadowRoot.querySelector('button'));
            await checkPosition(slider, index);
        }
        await expect(prev).toHaveAttribute('disabled');
    },
}`,...(Z=(X=h.parameters)==null?void 0:X.docs)==null?void 0:Z.source}}};var ee,te,ae;E.parameters={...E.parameters,docs:{...(ee=E.parameters)==null?void 0:ee.docs,source:{originalSource:`{
    ...Example,
    name: 'Выравнивание слайдов',
    args: { ...Example.args, layout: '1.5', loop: true, align: 'center' },
    parameters: sliderParameters(resorts, ['layout', 'loop']),
    play: async ({ canvasElement, args }) => {
        const slider = canvasElement.querySelector('coral-slider');
        await slider.updateComplete;
        await checkPosition(slider, 0, args.align);
        slider.next();
        await checkPosition(slider, 1, args.align);
        slider.prev();
        await checkPosition(slider, 0, args.align);
    },
}`,...(ae=(te=E.parameters)==null?void 0:te.docs)==null?void 0:ae.source}}};var re,oe,ne;q.parameters={...q.parameters,docs:{...(re=q.parameters)==null?void 0:re.docs,source:{originalSource:`{
    ...Example,
    name: 'Программное управление',
    args: { ...Example.args, layout: '2', loop: true, nav: 'off', 'pager-scale': 'off' },
    parameters: sliderParameters(\`<div role="group" aria-label="Выбор курорта">
    <coral-button trait="pale"><button type="button" data-prev>Назад</button></coral-button>
    <coral-button><button type="button" data-select="2">К третьему курорту</button></coral-button>
    <coral-button trait="pale"><button type="button" data-next>Вперёд</button></coral-button>
</div>
\${resorts.replace('<coral-slider>', '<coral-slider id="story-resorts-api">')}\`, ['layout', 'align', 'nav']),
    play: async ({ canvasElement, canvas, userEvent }) => {
        const slider = canvasElement.querySelector('coral-slider');
        await slider.updateComplete;
        for (const [name, index] of [['Вперёд', 1], ['Назад', 0], ['К третьему курорту', 2]]) {
            await userEvent.click(canvas.getByRole('button', { name }));
            await checkPosition(slider, index);
        }
        slider.select(0);
        await checkPosition(slider, 0);
    },
}`,...(ne=(oe=q.parameters)==null?void 0:oe.docs)==null?void 0:ne.source}}};export{E as Alignment,f as Arrows,x as Continuous,b as Dots,t as Example,h as External,w as Loop,q as Programmatic,v as Single,S as WithoutArrows,xe as __namedExportsOrder,be as default};
