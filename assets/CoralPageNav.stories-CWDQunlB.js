import{s as K}from"./iframe-DCVtY1mO.js";import{n as U}from"./navigationBuilder-uLeIt4EW.js";import{c as Y,n as j,p as z,h}from"./component-DP6ePDGx.js";import"./preload-helper-Dp1pzeXC.js";import"./builder-BV91Q9Qg.js";import"./blocks-Che-UtNi.js";K();const{expect:t,waitFor:v}=__STORYBOOK_MODULE_TEST__,ee={id:"coral-page-nav",title:"Навигация/Навигация по странице",component:"coral-page-nav",tags:["autodocs"],parameters:{docs:Y}},I=[["Номера","Для двоих подойдёт стандарт с балконом. Для семьи есть двухкомнатные номера с отдельной гостиной.","rooms"],["Питание","Завтрак подают на террасе с 7 до 11 утра. На ужин можно заказать блюда на гриле.","dining"],h[1],["Развлечения","Днём у бассейна проходят занятия по аквааэробике, а вечером в амфитеатре выступают музыканты.","activities"]];function B(a){return j("coral-page-nav",a,z(a))}const s={name:"Навигация по странице",...B(h),play:async({canvas:a,userEvent:V})=>{const n=await a.findAllByRole("link"),i=n[0].closest("coral-page-nav"),p=i.ownerDocument,o=p.defaultView,P=o.location.href,g=n.map(r=>p.getElementById(r.hash.slice(1)));for(const[r,N]of g.entries())await t(N.querySelector("h2").textContent).toBe(n[r].textContent);try{await v(()=>t(p.documentElement.style.scrollPaddingTop).not.toBe("")),await V.click(n.at(-1)),await v(()=>{t(n.at(-1)).toHaveAttribute("aria-current","location"),t(o.getComputedStyle(i).position).toBe("fixed"),t(n.at(-1).getBoundingClientRect().right).toBeLessThanOrEqual(i.getBoundingClientRect().right+1);const r=g.at(-1).querySelector("h2").getBoundingClientRect();t(r.top).toBeGreaterThanOrEqual(i.getBoundingClientRect().bottom),t(r.bottom).toBeLessThanOrEqual(o.innerHeight)}),g[0].scrollIntoView({behavior:"instant"}),await v(()=>{t(n[0]).toHaveAttribute("aria-current","location"),t(n[0].getBoundingClientRect().left).toBeGreaterThanOrEqual(i.getBoundingClientRect().left-1)}),await t(n.at(-1)).not.toHaveAttribute("aria-current")}finally{o.history.replaceState(o.history.state,"",P),o.scrollTo({top:0,behavior:"instant"})}}},c={tags:["!dev"],...s,name:"Страница отеля",...B(I)},l={...s,name:"Много разделов",...B([h[0],...I,["Детский клуб","Для детей от четырёх лет проводят квесты и творческие занятия.","kids"],["Спорт и фитнес","Гостям доступны теннисные корты и тренажёрный зал с видом на море.","sports"],["Спа-центр","Запишитесь на массаж на стойке спа-центра у крытого бассейна.","spa"],["Как добраться","Дорога от аэропорта на групповом трансфере занимает около часа.","transfer"],["Условия проживания","Заселение с 14 часов, выезд до полудня. Багаж можно оставить на стойке регистрации.","check-in"],["Контакты отеля","Стойка регистрации в главном корпусе работает круглосуточно.","contacts"]])},e={...U(!1),name:"Конструктор"},u={...e,tags:["!dev"],name:"Только навигация",args:{...e.args,sections:!1}},m={...e,tags:["!dev"],name:"Повторяющийся якорь",args:{...e.args,items:e.args.items.map(a=>({...a,anchor:"rooms",manual:!0}))}},d={...e,tags:["!dev"],name:"Нет разделов",args:{...e.args,items:[]}},te=["Example","Hotel","Many","Builder","MenuOnly","DuplicateAnchor","EmptyList"];var w,y,f;s.parameters={...s.parameters,docs:{...(w=s.parameters)==null?void 0:w.docs,source:{originalSource:`{
    name: 'Навигация по странице',
    ...navigation(hotelSections),
    play: async ({ canvas, userEvent }) => {
        const links = await canvas.findAllByRole('link');
        const nav = links[0].closest('coral-page-nav');
        const doc = nav.ownerDocument;
        const view = doc.defaultView;
        const url = view.location.href;
        const sections = links.map(link => doc.getElementById(link.hash.slice(1)));
        for (const [index, section] of sections.entries()) {
            await expect(section.querySelector('h2').textContent).toBe(links[index].textContent);
        }
        try {
            await waitFor(() => expect(doc.documentElement.style.scrollPaddingTop).not.toBe(''));
            await userEvent.click(links.at(-1));
            await waitFor(() => {
                expect(links.at(-1)).toHaveAttribute('aria-current', 'location');
                expect(view.getComputedStyle(nav).position).toBe('fixed');
                expect(links.at(-1).getBoundingClientRect().right).toBeLessThanOrEqual(nav.getBoundingClientRect().right + 1);
                const heading = sections.at(-1).querySelector('h2').getBoundingClientRect();
                expect(heading.top).toBeGreaterThanOrEqual(nav.getBoundingClientRect().bottom);
                expect(heading.bottom).toBeLessThanOrEqual(view.innerHeight);
            });
            sections[0].scrollIntoView({ behavior: 'instant' });
            await waitFor(() => {
                expect(links[0]).toHaveAttribute('aria-current', 'location');
                expect(links[0].getBoundingClientRect().left).toBeGreaterThanOrEqual(nav.getBoundingClientRect().left - 1);
            });
            await expect(links.at(-1)).not.toHaveAttribute('aria-current');
        } finally {
            view.history.replaceState(view.history.state, '', url);
            view.scrollTo({ top: 0, behavior: 'instant' });
        }
    },
}`,...(f=(y=s.parameters)==null?void 0:y.docs)==null?void 0:f.source}}};var x,E,k;c.parameters={...c.parameters,docs:{...(x=c.parameters)==null?void 0:x.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Страница отеля',
    ...navigation(hotel),
}`,...(k=(E=c.parameters)==null?void 0:E.docs)==null?void 0:k.source}}};var S,C,O;l.parameters={...l.parameters,docs:{...(S=l.parameters)==null?void 0:S.docs,source:{originalSource:`{
    ...Example,
    name: 'Много разделов',
    ...navigation([
        hotelSections[0],
        ...hotel,
        ['Детский клуб', 'Для детей от четырёх лет проводят квесты и творческие занятия.', 'kids'],
        ['Спорт и фитнес', 'Гостям доступны теннисные корты и тренажёрный зал с видом на море.', 'sports'],
        ['Спа-центр', 'Запишитесь на массаж на стойке спа-центра у крытого бассейна.', 'spa'],
        ['Как добраться', 'Дорога от аэропорта на групповом трансфере занимает около часа.', 'transfer'],
        ['Условия проживания', 'Заселение с 14 часов, выезд до полудня. Багаж можно оставить на стойке регистрации.', 'check-in'],
        ['Контакты отеля', 'Стойка регистрации в главном корпусе работает круглосуточно.', 'contacts'],
    ]),
}`,...(O=(C=l.parameters)==null?void 0:C.docs)==null?void 0:O.source}}};var R,T,b;e.parameters={...e.parameters,docs:{...(R=e.parameters)==null?void 0:R.docs,source:{originalSource:"{ ...navigationBuilder(false), name: 'Конструктор' }",...(b=(T=e.parameters)==null?void 0:T.docs)==null?void 0:b.source}}};var q,H,A;u.parameters={...u.parameters,docs:{...(q=u.parameters)==null?void 0:q.docs,source:{originalSource:`{
    ...Builder, tags: ['!dev'], name: 'Только навигация',
    args: { ...Builder.args, sections: false },
}`,...(A=(H=u.parameters)==null?void 0:H.docs)==null?void 0:A.source}}};var _,L,D;m.parameters={...m.parameters,docs:{...(_=m.parameters)==null?void 0:_.docs,source:{originalSource:`{
    ...Builder, tags: ['!dev'], name: 'Повторяющийся якорь',
    args: { ...Builder.args, items: Builder.args.items.map(row => ({ ...row, anchor: 'rooms', manual: true })) },
}`,...(D=(L=m.parameters)==null?void 0:L.docs)==null?void 0:D.source}}};var M,F,G;d.parameters={...d.parameters,docs:{...(M=d.parameters)==null?void 0:M.docs,source:{originalSource:`{
    ...Builder, tags: ['!dev'], name: 'Нет разделов',
    args: { ...Builder.args, items: [] },
}`,...(G=(F=d.parameters)==null?void 0:F.docs)==null?void 0:G.source}}};export{e as Builder,m as DuplicateAnchor,d as EmptyList,s as Example,c as Hotel,l as Many,u as MenuOnly,te as __namedExportsOrder,ee as default};
