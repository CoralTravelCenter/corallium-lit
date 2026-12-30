import{s as sa}from"./iframe-DCVtY1mO.js";import{n as ra}from"./navigationBuilder-uLeIt4EW.js";import{c as na,t as ia,n as oa,b as ca,d as ea}from"./component-DP6ePDGx.js";import"./preload-helper-Dp1pzeXC.js";import"./builder-BV91Q9Qg.js";import"./blocks-Che-UtNi.js";sa();const{expect:s,waitFor:E}=__STORYBOOK_MODULE_TEST__,wa={id:"coral-tabs",title:"Навигация/Вкладки",component:"coral-tabs",tags:["autodocs"],parameters:{docs:na}},d=[...ea,["Экскурсии","Прогуляйтесь по старому городу с гидом и загляните на местный рынок."]];function m(e){return oa("coral-tabs",e,ca(e))}const r={name:"Вкладки",...m(ea),play:async({canvas:e,userEvent:t,args:o,globals:ta})=>{o=ia(o,ta);const h=await e.findAllByRole("tab"),i=h.filter(l=>!l.parentElement.hasAttribute("disabled")),n=i[0],x=i.at(-1),k=n.closest("coral-tabs").shadowRoot.querySelector('[role="tablist"]'),c=async l=>{const f=e.getByRole("tabpanel");await s(f).toBeVisible(),await s(f.id).toBe(l.getAttribute("aria-controls")),await s(l).toHaveAttribute("aria-selected","true"),await s(f.textContent).toBe(o["text"+(h.indexOf(l)+1)])};await c(n),await t.click(i[1]),await c(i[1]),await t.click(n),await t.keyboard("{ArrowRight}"),await s(i[1]).toHaveFocus(),await c(i[1]),await t.keyboard("{ArrowLeft}"),await s(n).toHaveFocus(),await t.keyboard("{End}"),await s(x).toHaveFocus(),await c(x),await E(()=>s(x.getBoundingClientRect().right).toBeLessThanOrEqual(k.getBoundingClientRect().right+1)),await t.keyboard("{Home}"),await c(n),await E(()=>s(n.getBoundingClientRect().left).toBeGreaterThanOrEqual(k.getBoundingClientRect().left-1)),await s(n).toHaveFocus(),n.blur()}},p={tags:["!dev"],...r,name:"Три вкладки",...m(d)},u={...r,name:"Недоступная вкладка",...m([d[0],["В горах","Маршруты откроются после схода снега."," disabled"],d[2]]),play:async e=>{const t=await e.canvas.findAllByRole("tab");await s(t[1]).toBeDisabled(),await r.play(e)}},g={...r,name:"Много вкладок",...m([...d,["Семейный отдых","Пока дети играют в клубе, родители могут отдохнуть у бассейна."],["Спа и велнес","Начните день с йоги, а вечером загляните в хаммам."],["Гастрономические туры","Научитесь готовить местные блюда на мастер-классе у шефа."],["Морские круизы","Посетите несколько островов за одну поездку."],["Активный отдых","Выберите веломаршрут вдоль берега или сплав по реке."],["Выходные в городе","За два дня можно обойти главные музеи и прогуляться по набережной."],["Зимние каникулы","Соберите семью на горнолыжном курорте с учебными склонами."]])},la=["ui--seawaves--regular","ui--map--regular","ui--camera--regular"],b={tags:["!dev"],...r,name:"Вкладки с иконками",...m(d.map(([e,t],o)=>[e,t,` icon-prefix="${la[o]}"`]))},a={...ra(!0),name:"Конструктор"},w={...a,tags:["!dev"],name:"Просмотр отключённой панели",args:{...a.args,editing:"item-1",items:a.args.items.map((e,t)=>({...e,disabled:t===1}))}},B={...a,tags:["!dev"],name:"Пустая панель",args:{...a.args,items:[{...a.args.items[0],blocks:[]}]}},v={...a,tags:["!dev"],name:"Нет доступных вкладок",args:{...a.args,items:a.args.items.map(e=>({...e,disabled:!0}))}},y={...a,tags:["!dev"],name:"Ошибка вложенной метки",args:{...a.args,items:[{...a.args.items[0],blocks:[{uid:"empty-tag",kind:"tag",args:{text:"",icon:"",wrapSection:!1}}]}]}},Ba=["Example","Three","Disabled","Many","WithIcons","Builder","DisabledPreview","EmptyPanel","AllDisabled","InvalidBlock"];var R,A,S;r.parameters={...r.parameters,docs:{...(R=r.parameters)==null?void 0:R.docs,source:{originalSource:`{
    name: 'Вкладки',
    ...tabs(restTabs),
    play: async ({ canvas, userEvent, args, globals }) => {
        args = typographyArgs(args, globals);
        const actions = await canvas.findAllByRole('tab');
        const available = actions.filter(action => !action.parentElement.hasAttribute('disabled'));
        const first = available[0];
        const last = available.at(-1);
        const list = first.closest('coral-tabs').shadowRoot.querySelector('[role="tablist"]');
        const check = async action => {
            const panel = canvas.getByRole('tabpanel');
            await expect(panel).toBeVisible();
            await expect(panel.id).toBe(action.getAttribute('aria-controls'));
            await expect(action).toHaveAttribute('aria-selected', 'true');
            await expect(panel.textContent).toBe(args['text' + (actions.indexOf(action) + 1)]);
        };
        await check(first);
        await userEvent.click(available[1]);
        await check(available[1]);
        await userEvent.click(first);
        await userEvent.keyboard('{ArrowRight}');
        await expect(available[1]).toHaveFocus();
        await check(available[1]);
        await userEvent.keyboard('{ArrowLeft}');
        await expect(first).toHaveFocus();
        await userEvent.keyboard('{End}');
        await expect(last).toHaveFocus();
        await check(last);
        await waitFor(() => expect(last.getBoundingClientRect().right).toBeLessThanOrEqual(list.getBoundingClientRect().right + 1));
        await userEvent.keyboard('{Home}');
        await check(first);
        await waitFor(() => expect(first.getBoundingClientRect().left).toBeGreaterThanOrEqual(list.getBoundingClientRect().left - 1));
        await expect(first).toHaveFocus();
        first.blur();
    },
}`,...(S=(A=r.parameters)==null?void 0:A.docs)==null?void 0:S.source}}};var H,T,C;p.parameters={...p.parameters,docs:{...(H=p.parameters)==null?void 0:H.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Три вкладки',
    ...tabs(trips),
}`,...(C=(T=p.parameters)==null?void 0:T.docs)==null?void 0:C.source}}};var F,O,D;u.parameters={...u.parameters,docs:{...(F=u.parameters)==null?void 0:F.docs,source:{originalSource:`{
    ...Example,
    name: 'Недоступная вкладка',
    ...tabs([trips[0], ['В горах', 'Маршруты откроются после схода снега.', ' disabled'], trips[2]]),
    play: async context => {
        const actions = await context.canvas.findAllByRole('tab');
        await expect(actions[1]).toBeDisabled();
        await Example.play(context);
    },
}`,...(D=(O=u.parameters)==null?void 0:O.docs)==null?void 0:D.source}}};var _,q,L;g.parameters={...g.parameters,docs:{...(_=g.parameters)==null?void 0:_.docs,source:{originalSource:`{
    ...Example,
    name: 'Много вкладок',
    ...tabs([
        ...trips,
        ['Семейный отдых', 'Пока дети играют в клубе, родители могут отдохнуть у бассейна.'],
        ['Спа и велнес', 'Начните день с йоги, а вечером загляните в хаммам.'],
        ['Гастрономические туры', 'Научитесь готовить местные блюда на мастер-классе у шефа.'],
        ['Морские круизы', 'Посетите несколько островов за одну поездку.'],
        ['Активный отдых', 'Выберите веломаршрут вдоль берега или сплав по реке.'],
        ['Выходные в городе', 'За два дня можно обойти главные музеи и прогуляться по набережной.'],
        ['Зимние каникулы', 'Соберите семью на горнолыжном курорте с учебными склонами.'],
    ]),
}`,...(L=(q=g.parameters)==null?void 0:q.docs)==null?void 0:L.source}}};var I,P,M;b.parameters={...b.parameters,docs:{...(I=b.parameters)==null?void 0:I.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Вкладки с иконками',
    ...tabs(trips.map(([name, text], index) => [name, text, \` icon-prefix="\${icons[index]}"\`])),
}`,...(M=(P=b.parameters)==null?void 0:P.docs)==null?void 0:M.source}}};var G,V,W;a.parameters={...a.parameters,docs:{...(G=a.parameters)==null?void 0:G.docs,source:{originalSource:"{ ...navigationBuilder(true), name: 'Конструктор' }",...(W=(V=a.parameters)==null?void 0:V.docs)==null?void 0:W.source}}};var $,K,U;w.parameters={...w.parameters,docs:{...($=w.parameters)==null?void 0:$.docs,source:{originalSource:`{
    ...Builder, tags: ['!dev'], name: 'Просмотр отключённой панели',
    args: { ...Builder.args, editing: 'item-1', items: Builder.args.items.map((row, i) => ({ ...row, disabled: i === 1 })) },
}`,...(U=(K=w.parameters)==null?void 0:K.docs)==null?void 0:U.source}}};var Y,j,z;B.parameters={...B.parameters,docs:{...(Y=B.parameters)==null?void 0:Y.docs,source:{originalSource:`{
    ...Builder, tags: ['!dev'], name: 'Пустая панель',
    args: { ...Builder.args, items: [{ ...Builder.args.items[0], blocks: [] }] },
}`,...(z=(j=B.parameters)==null?void 0:j.docs)==null?void 0:z.source}}};var J,N,Q;v.parameters={...v.parameters,docs:{...(J=v.parameters)==null?void 0:J.docs,source:{originalSource:`{
    ...Builder, tags: ['!dev'], name: 'Нет доступных вкладок',
    args: { ...Builder.args, items: Builder.args.items.map(row => ({ ...row, disabled: true })) },
}`,...(Q=(N=v.parameters)==null?void 0:N.docs)==null?void 0:Q.source}}};var X,Z,aa;y.parameters={...y.parameters,docs:{...(X=y.parameters)==null?void 0:X.docs,source:{originalSource:`{
    ...Builder, tags: ['!dev'], name: 'Ошибка вложенной метки',
    args: { ...Builder.args, items: [{ ...Builder.args.items[0], blocks: [
        { uid: 'empty-tag', kind: 'tag', args: { text: '', icon: '', wrapSection: false } },
    ] }] },
}`,...(aa=(Z=y.parameters)==null?void 0:Z.docs)==null?void 0:aa.source}}};export{v as AllDisabled,a as Builder,u as Disabled,w as DisabledPreview,B as EmptyPanel,r as Example,y as InvalidBlock,g as Many,p as Three,b as WithIcons,Ba as __namedExportsOrder,wa as default};
