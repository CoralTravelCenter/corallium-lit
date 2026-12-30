import{s as pe}from"./iframe-BToH7OR1.js";import{c as de,r as C,a as ue,e as ge,s as me}from"./component-z16DSrKg.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-CzUD1RvF.js";pe();const{expect:l,waitFor:B}=__STORYBOOK_MODULE_TEST__,xe={id:"coral-slider",title:"Слайдер/Слайдер",component:"coral-slider",tags:["autodocs"],parameters:{docs:de}},d=ue("coral-slider");d.argTypes.layout.control={type:"select",labels:{"1 / 2 / 3":"От одной до трёх карточек","1 / 2":"Одна или две карточки",1:"По одной карточке"}};d.argTypes.align.control={type:"select",labels:{start:"По левому краю",center:"По центру",end:"По правому краю"}};d.argTypes.nav.control={type:"select",labels:{on:"Показать",off:"Скрыть"}};d.argTypes["pager-scale"].control={type:"select",labels:{discrete:"Точки",continuous:"Непрерывная шкала",off:"Без индикатора"}};const t={name:"Слайдер",...d,render:C,play:async({canvasElement:a,canvas:r,args:e,userEvent:n})=>{const s=a.querySelector("coral-slider");await s.updateComplete,await l(r.getByText("Скопировать")).toBeVisible();const o=s.shadowRoot,c=o.querySelectorAll('[part="slide"]');await l(c).toHaveLength(4);const p=o.querySelector("coral-pager");e["pager-scale"]==="off"?await l(p).toBeNull():(await l(p).toHaveAttribute("scale",e["pager-scale"]),await p.updateComplete);const g=o.querySelectorAll('[part~="nav"]');await l(g).toHaveLength(e.nav==="on"?2:0);const i=p==null?void 0:p.shadowRoot.querySelectorAll('[part~="dot"]'),ce=c[0].getBoundingClientRect().left,ie=m=>Math.abs(m.getBoundingClientRect().left-ce)<1,T=async(m,k)=>{const v=o.querySelector(`[part~="nav-${m}"]`);v!=null&&v.getClientRects().length?await n.click(v.shadowRoot.querySelector("button")):i!=null&&i.length?await n.click(i[k]):s[m](),await B(()=>l(ie(c[k])).toBe(!0),{timeout:2e3})};await T(e.loop?"prev":"next",e.loop?c.length-1:1),await T(e.loop?"next":"prev",0)}},y={tags:["!dev"],name:"Один слайд",...d,args:{...t.args,layout:"1"},parameters:A(me,["gap","align","loop","nav","pager-scale"]),render:C,play:async({canvasElement:a,canvas:r})=>{const e=a.querySelector("coral-slider");await e.updateComplete,await l(e.querySelectorAll("coral-slide")).toHaveLength(1),await l(r.getByText("Паландокен")).toBeVisible(),await l(e.shadowRoot.querySelector("coral-pager, coral-nav-button")).toBeNull(),await l(r.getByText("Скопировать")).toBeVisible()}},w={tags:["!dev"],...t,name:"Бесконечная прокрутка",args:{...t.args,layout:"1",loop:!0}},b={tags:["!dev"],...t,name:"Навигация с точками",args:{...t.args,layout:"1"}},x={tags:["!dev"],...t,name:"Навигация со шкалой",args:{...t.args,"pager-scale":"continuous"}},f={tags:["!dev"],...t,name:"Только стрелки",args:{...t.args,"pager-scale":"off"}},S={tags:["!dev"],...t,name:"Без стрелок",args:{...t.args,nav:"off"}},R=ge["coral-slider"].html;function A(a,r=[],e={}){const n=r.flatMap(o=>[o,d.argTypes[o].name]),s=[...d.parameters.controls.include,...Object.entries(e).flatMap(([o,c])=>[o,c.name])];return{exampleHtml:a,controls:{include:s,exclude:n}}}async function u(a,r,e="start"){const n=a.shadowRoot;await B(()=>{const s=n.querySelector('[part="viewport"]').getBoundingClientRect(),o=n.querySelectorAll('[part="slide"]')[r].getBoundingClientRect(),c=(s.width-o.width)*{start:0,center:.5,end:1}[e];l(Math.abs(o.left-s.left-c)).toBeLessThan(2)},{timeout:2500})}const H={arrowShape:{name:"Форма стрелок",control:"select",options:["pill","rounded"],table:{category:"Внешние кнопки"}},prevIcon:{name:"Иконка назад",control:"text",table:{category:"Внешние кнопки"}},nextIcon:{name:"Иконка вперёд",control:"text",table:{category:"Внешние кнопки"}}},h={...t,name:"Внешняя навигация",args:{...t.args,nav:"off",layout:"1 / 2",arrowShape:"pill",prevIcon:"",nextIcon:""},argTypes:{...t.argTypes,...H},render:(a,r)=>C(a,r,e=>{e.previousElementSibling.querySelectorAll("coral-nav-button").forEach((s,o)=>{const c=o?a.nextIcon:a.prevIcon;c&&s.setAttribute("icon",c),a.arrowShape!=="pill"&&s.setAttribute("shape",a.arrowShape)})}),parameters:A(`<div role="group" aria-label="Листать курорты">
    <coral-nav-button id="story-resorts-prev" preset="left" label="Предыдущий курорт"></coral-nav-button>
    <coral-nav-button id="story-resorts-next" preset="right" label="Следующий курорт"></coral-nav-button>
</div>
${R.replace("<coral-slider>",'<coral-slider prev-button="#story-resorts-prev" next-button="#story-resorts-next">')}`,["nav","loop","align"],H),play:async({canvasElement:a,userEvent:r})=>{const e=a.querySelector("coral-slider"),[n,s]=a.querySelectorAll("coral-nav-button");await e.updateComplete,await B(()=>l(n).toHaveAttribute("disabled"));const o=e.shadowRoot,c=o.querySelectorAll('[part="slide"]'),p=Math.round(o.querySelector('[part="viewport"]').clientWidth/c[0].offsetWidth),g=c.length-p;for(let i=1;i<=g;i++)await r.click(s.shadowRoot.querySelector("button")),await u(e,i),await l(n).not.toHaveAttribute("disabled");await l(s).toHaveAttribute("disabled");for(let i=g-1;i>=0;i--)await r.click(n.shadowRoot.querySelector("button")),await u(e,i);await l(n).toHaveAttribute("disabled")}},E={...t,name:"Выравнивание слайдов",args:{...t.args,layout:"1.5",loop:!0,align:"center"},parameters:A(R,["layout","loop"]),play:async({canvasElement:a,args:r})=>{const e=a.querySelector("coral-slider");await e.updateComplete,await u(e,0,r.align),e.next(),await u(e,1,r.align),e.prev(),await u(e,0,r.align)}},q={...t,name:"Программное управление",args:{...t.args,layout:"2",loop:!0,nav:"off","pager-scale":"off"},parameters:A(`<div role="group" aria-label="Выбор курорта">
    <coral-button trait="pale"><button type="button" data-prev>Назад</button></coral-button>
    <coral-button><button type="button" data-select="2">К третьему курорту</button></coral-button>
    <coral-button trait="pale"><button type="button" data-next>Вперёд</button></coral-button>
</div>
${R.replace("<coral-slider>",'<coral-slider id="story-resorts-api">')}`,["layout","align","nav"]),play:async({canvasElement:a,canvas:r,userEvent:e})=>{const n=a.querySelector("coral-slider");await n.updateComplete;for(const[s,o]of[["Вперёд",1],["Назад",0],["К третьему курорту",2]])await e.click(r.getByRole("button",{name:s})),await u(n,o);n.select(0),await u(n,0)}},fe=["Example","Single","Loop","Dots","Continuous","Arrows","WithoutArrows","External","Alignment","Programmatic"];var P,I,L;t.parameters={...t.parameters,docs:{...(P=t.parameters)==null?void 0:P.docs,source:{originalSource:`{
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
}`,...(L=(I=t.parameters)==null?void 0:I.docs)==null?void 0:L.source}}};var _,M,O;y.parameters={...y.parameters,docs:{...(_=y.parameters)==null?void 0:_.docs,source:{originalSource:`{
    tags: ['!dev'],
    name: 'Один слайд',
    ...controls,
    args: { ...Example.args, layout: '1' },
    parameters: sliderParameters(singleSlide, ['gap', 'align', 'loop', 'nav', 'pager-scale']),
    render: renderComponent,
    play: async ({ canvasElement, canvas }) => {
        const slider = canvasElement.querySelector('coral-slider');
        await slider.updateComplete;
        await expect(slider.querySelectorAll('coral-slide')).toHaveLength(1);
        await expect(canvas.getByText('Паландокен')).toBeVisible();
        await expect(slider.shadowRoot.querySelector('coral-pager, coral-nav-button')).toBeNull();
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(O=(M=y.parameters)==null?void 0:M.docs)==null?void 0:O.source}}};var V,W,$;w.parameters={...w.parameters,docs:{...(V=w.parameters)==null?void 0:V.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Бесконечная прокрутка',
    args: { ...Example.args, layout: '1', loop: true },
}`,...($=(W=w.parameters)==null?void 0:W.docs)==null?void 0:$.source}}};var D,F,N;b.parameters={...b.parameters,docs:{...(D=b.parameters)==null?void 0:D.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Навигация с точками',
    args: { ...Example.args, layout: '1' },
}`,...(N=(F=b.parameters)==null?void 0:F.docs)==null?void 0:N.source}}};var j,K,U;x.parameters={...x.parameters,docs:{...(j=x.parameters)==null?void 0:j.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Навигация со шкалой',
    args: { ...Example.args, 'pager-scale': 'continuous' },
}`,...(U=(K=x.parameters)==null?void 0:K.docs)==null?void 0:U.source}}};var Y,z,G;f.parameters={...f.parameters,docs:{...(Y=f.parameters)==null?void 0:Y.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Только стрелки',
    args: { ...Example.args, 'pager-scale': 'off' },
}`,...(G=(z=f.parameters)==null?void 0:z.docs)==null?void 0:G.source}}};var J,Q,X;S.parameters={...S.parameters,docs:{...(J=S.parameters)==null?void 0:J.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Без стрелок',
    args: { ...Example.args, nav: 'off' },
}`,...(X=(Q=S.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};var Z,ee,te;h.parameters={...h.parameters,docs:{...(Z=h.parameters)==null?void 0:Z.docs,source:{originalSource:`{
    ...Example,
    name: 'Внешняя навигация',
    args: { ...Example.args, nav: 'off', layout: '1 / 2', arrowShape: 'pill', prevIcon: '', nextIcon: '' },
    argTypes: {
        ...Example.argTypes,
        ...arrowControls,
    },
    render: (args, context) => renderComponent(args, context, slider => {
        const arrows = slider.previousElementSibling.querySelectorAll('coral-nav-button');
        arrows.forEach((arrow, index) => {
            const icon = index ? args.nextIcon : args.prevIcon;
            if (icon) arrow.setAttribute('icon', icon);
            if (args.arrowShape !== 'pill') arrow.setAttribute('shape', args.arrowShape);
        });
    }),
    parameters: sliderParameters(\`<div role="group" aria-label="Листать курорты">
    <coral-nav-button id="story-resorts-prev" preset="left" label="Предыдущий курорт"></coral-nav-button>
    <coral-nav-button id="story-resorts-next" preset="right" label="Следующий курорт"></coral-nav-button>
</div>
\${resorts.replace('<coral-slider>', '<coral-slider prev-button="#story-resorts-prev" next-button="#story-resorts-next">')}\`, ['nav', 'loop', 'align'], arrowControls),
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
}`,...(te=(ee=h.parameters)==null?void 0:ee.docs)==null?void 0:te.source}}};var ae,re,oe;E.parameters={...E.parameters,docs:{...(ae=E.parameters)==null?void 0:ae.docs,source:{originalSource:`{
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
}`,...(oe=(re=E.parameters)==null?void 0:re.docs)==null?void 0:oe.source}}};var ne,se,le;q.parameters={...q.parameters,docs:{...(ne=q.parameters)==null?void 0:ne.docs,source:{originalSource:`{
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
}`,...(le=(se=q.parameters)==null?void 0:se.docs)==null?void 0:le.source}}};export{E as Alignment,f as Arrows,x as Continuous,b as Dots,t as Example,h as External,w as Loop,q as Programmatic,y as Single,S as WithoutArrows,fe as __namedExportsOrder,xe as default};
